import { createHash, createHmac } from "node:crypto";
import { isIP, SocketAddress } from "node:net";

const minute = 60_000;
const hour = 60 * minute;

function valid(data) {
  return data !== null && typeof data === "object" && !Array.isArray(data)
    && Object.keys(data).length === 4
    && Object.keys(data).every(key => ["name", "email", "consent", "policyVersion"].includes(key))
    && typeof data.name === "string" && data.name === data.name.trim()
    && data.name.length >= 2 && data.name.length <= 80
    && !/(https?:|www\.|[<>{}@/\\]|[\x00-\x1f])/i.test(data.name)
    && typeof data.email === "string" && data.email.length <= 254
    && data.email === data.email.trim().toLowerCase()
    && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)
    && data.consent === true && data.policyVersion === "2026-12-26";
}

// ip must come from a trusted ingress. Never use a value from the form.
export async function signup({ db, ip, secret, data, timestamp, now = Date.now }) {
  if (!isIP(ip) || !secret) throw new Error("Missing trusted client address or server secret");
  const address = new SocketAddress({ address: ip, family: isIP(ip) === 6 ? "ipv6" : "ipv4" }).address;
  const source = createHmac("sha256", secret).update(address.replace(/^::ffff:(?=\d+\.)/, "")).digest("hex");
  const bucket = db.doc("waitlistLimits/" + source);
  const accepted = valid(data);

  return db.runTransaction(async tx => {
    const snapshot = await tx.get(bucket);
    const time = now();
    const recent = (snapshot.data()?.attempts ?? []).filter(t => t > time - hour);
    const short = recent.filter(t => t > time - minute);
    const until = Math.max(
      short.length >= 5 ? short[0] + minute : 0,
      recent.length >= 20 ? recent[0] + hour : 0,
    );
    if (until > time) {
      return { status: "limited", retryAfter: Math.ceil((until - time) / 1000) };
    }

    // All reads must precede writes. Count invalid and duplicate attempts too.
    const entry = accepted
      ? db.doc("waitlist/" + createHash("sha256").update(data.email).digest("hex"))
      : null;
    const exists = entry && (await tx.get(entry)).exists;
    tx.set(bucket, {
      attempts: [...recent, time].sort((a, b) => a - b),
      expiresAt: new Date(time + hour),
    });
    if (!entry) return { status: "invalid" };
    if (!exists) {
      tx.create(entry, { ...data, status: "pending", createdAt: timestamp() });
    }
    // Avoid revealing whether a particular email was already registered.
    return { status: "success" };
  });
}
