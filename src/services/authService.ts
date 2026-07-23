import {
  onAuthStateChanged,
  signInAnonymously,
  type User,
} from "firebase/auth";

import { getFirebaseAuth, isFirebaseConfigured } from "@/services/firebase";

const LOCAL_UID = "local-preview-user";

export type AuthUser = {
  uid: string;
  isLocal: boolean;
};

export function subscribeToAuth(
  onChange: (user: AuthUser) => void,
): () => void {
  const auth = getFirebaseAuth();

  if (!isFirebaseConfigured || !auth) {
    onChange({ uid: LOCAL_UID, isLocal: true });
    return () => undefined;
  }

  const unsubscribe = onAuthStateChanged(auth, (firebaseUser: User | null) => {
    if (firebaseUser) {
      onChange({ uid: firebaseUser.uid, isLocal: false });
      return;
    }

    void signInAnonymously(auth);
  });

  return unsubscribe;
}
