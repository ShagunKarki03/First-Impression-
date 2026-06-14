import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import {
  browserPopupRedirectResolver,
  getAuth,
  indexedDBLocalPersistence,
  initializeAuth,
  type Auth,
} from "firebase/auth";
import { getFirebaseClientConfig } from "@/lib/firebase/config";

let clientAuth: Auth | undefined;

function getFirebaseApp(): FirebaseApp {
  if (getApps().length > 0) {
    return getApp();
  }
  return initializeApp(getFirebaseClientConfig());
}

export function getClientAuth(): Auth {
  if (clientAuth) {
    return clientAuth;
  }

  const app = getFirebaseApp();

  if (typeof window === "undefined") {
    clientAuth = getAuth(app);
    return clientAuth;
  }

  clientAuth = initializeAuth(app, {
    persistence: indexedDBLocalPersistence,
    popupRedirectResolver: browserPopupRedirectResolver,
  });
  return clientAuth;
}

export { isFirebaseConfigured } from "@/lib/firebase/config";
