export function prefersGoogleRedirect(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  const ua = window.navigator.userAgent;
  return /iPhone|iPad|iPod|Android|Mobile/i.test(ua);
}

function getAuthDomain(): string {
  if (typeof window === "undefined") {
    return process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? "";
  }

  const { hostname } = window.location;
  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? "";
  }

  // Use the app domain on production so /__/auth proxy shares storage (Safari fix).
  return hostname;
}

export function getFirebaseClientConfig() {
  return {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: getAuthDomain(),
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };
}

export function isFirebaseConfigured(): boolean {
  const config = getFirebaseClientConfig();
  return Boolean(config.apiKey && config.authDomain && config.projectId && config.appId);
}
