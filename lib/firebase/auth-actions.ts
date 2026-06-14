import {
  createUserWithEmailAndPassword,
  getRedirectResult,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
} from "firebase/auth";
import { getClientAuth } from "@/lib/firebase/client";
import { prefersGoogleRedirect } from "@/lib/firebase/config";

const googleProvider = new GoogleAuthProvider();

export async function signInWithGoogle() {
  const auth = getClientAuth();

  if (prefersGoogleRedirect()) {
    return signInWithRedirect(auth, googleProvider);
  }

  return signInWithPopup(auth, googleProvider);
}

export async function completeGoogleRedirectSignIn() {
  return getRedirectResult(getClientAuth());
}

export async function signInWithEmail(email: string, password: string) {
  return signInWithEmailAndPassword(getClientAuth(), email, password);
}

export async function signUpWithEmail(email: string, password: string) {
  return createUserWithEmailAndPassword(getClientAuth(), email, password);
}

export async function resetPassword(email: string) {
  return sendPasswordResetEmail(getClientAuth(), email);
}

export async function logOut() {
  return signOut(getClientAuth());
}
