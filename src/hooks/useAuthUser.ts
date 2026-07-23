import { useEffect, useState } from "react";

import { subscribeToAuth, type AuthUser } from "@/services/authService";

export function useAuthUser() {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => subscribeToAuth(setUser), []);

  return user;
}
