# Waitlist backend setup

Run commands from `kaws_waitlist`. Use a staging Firebase project first. The updated browser requires the callable. Old versions require direct database writes. Plan to release the function first, the frontend next and the rules last.

## 1. Test locally

Use Node 22 for the function and Java 21 for the Firestore emulator.

```sh
npm install --prefix functions
npm run test:security
npm run build
```

Keep the generated `functions/package-lock.json`. Use `npm ci --prefix functions` on subsequent installs.

- `npm run test:spam` runs offline checks against the form with mocked Firebase services and against the server logic with a simulated clock and database.
- `npm run test:rules` checks client permissions on the demo Firestore emulator.
- `npm run test:security` runs both and tests real Firestore transactions in the emulator. The transaction test submits six fictional addresses from one simulated source. Five should be saved and one limited. Two additional concurrent submissions for a single address should create only one more record. No live waitlist writes are needed.

The suite does not attest a real browser or verify the deployed network path. Test those in staging.

## 2. Configure the staging project

1. Register the web app in Firebase and use a score-based Enterprise key in App Check for the staging domain. Use that project's Firebase web settings and Enterprise site key in the root Vite environment. Check the project ID before building. Never deploy a debug token.
2. Confirm the default Firestore database exists. Configure a [Firestore TTL policy](https://firebase.google.com/docs/firestore/ttl) for the **waitlistLimits** collection group on the **expiresAt** timestamp field. Keep the waitlist collection out of this policy. Counters expire logically after one hour, even if asynchronous deletion takes longer.
3. Use the correct Firebase project for all commands. Replace the example ID. The following commands use Bash. Set the secret once per project. Creating another version rotates the counter key and resets the effective limits.

```bash
PROJECT_ID="replace-with-staging-project-id"
npx firebase login
node -e "process.stdout.write(require('node:crypto').randomBytes(32).toString('hex'))" | npx firebase functions:secrets:set WAITLIST_RATE_SECRET --data-file - --project "$PROJECT_ID"
npx firebase deploy --only functions:waitlist:joinWaitlist --project "$PROJECT_ID"
```

Supply `WAITLIST_WEB_APP_ID` when prompted. Use the web App ID matching `VITE_FIREBASE_APP_ID` in that project. The rate secret belongs only in [Secret Manager](https://firebase.google.com/docs/functions/config-env). Limit service account access to the necessary Firestore and secret permissions. Check billing alerts and usage. The instance limit controls scaling, not total spend.

## 3. Verify the callable

Use `npm run dev` with the staging project's Firebase settings and its registered localhost debug token. Leave the emulator flag false for this staging check. For a production-mode check use a staging domain registered for Enterprise. [App Check enforcement](https://firebase.google.com/docs/app-check/cloud-functions) is required by the callable even if Firestore has separate enforcement settings.

- Confirm a valid signup creates one pending document with a server timestamp. Duplicates get the same response without replacing the document.
- Confirm unverified requests and requests from another app cannot create entries. Verify App Check metrics in the staging console.
- Verify that `request.rawRequest.ip` identifies the client at your trusted ingress. Test two controlled networks and confirm separate counter documents appear. Verify proxy trust settings. Do not rely on the per-IP limit if the address is shared by the entire deployment or controlled by untrusted forwarding headers. Do not accept IPs from form fields.
- The server stores a keyed digest of the address and attempt times in a separate counter. Review the privacy wording and log retention settings before launch. The two limits may affect legitimate users on shared Wi-Fi. Distributed traffic can still consume resources.

## 4. Release the website and close direct writes

Review the complete local `firestore.rules` against the deployed rules first. This file also governs collections outside the waitlist. Use the target project's matching web configuration and App ID. Confirm the callable works before switching the frontend.

```bash
npm run build
npx firebase deploy --only hosting --project "$PROJECT_ID"
npx firebase deploy --only firestore:rules --project "$PROJECT_ID"
```

For a different static host publish the rebuilt `dist/` there instead of running the Hosting command. Apply rules promptly after the frontend. The limits are incomplete until direct creates are denied. Old tabs may need refreshing. Verify one final signup after locking the rules and check that the counter stays private. Repeat this sequence with production settings only after staging passes.
