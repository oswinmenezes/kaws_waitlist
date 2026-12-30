// Shared by the form and the lazy-loaded SDK. Only local development can
// use Firebase's registered debug tokens in place of a reCAPTCHA site key.
const debug = import.meta.env.DEV && import.meta.env.VITE_APPCHECK_DEBUG_TOKEN?.trim();
export const debugToken = debug && debug !== "false" ? debug : undefined;
export const siteKey = import.meta.env.VITE_RECAPTCHA_ENTERPRISE_SITE_KEY?.trim();

export const firebaseOptions = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const { apiKey, projectId, appId } = firebaseOptions;
export const firebaseConfigured = Boolean(apiKey && projectId && appId && (siteKey || debugToken));
export const useLocalStub =
  import.meta.env.DEV && !Object.values(firebaseOptions).some(Boolean) && !siteKey && !debugToken;
