import { useEffect, useState } from "react";
import { getUser, isAuthenticated, type User } from "../utils/auth";

export function useAuth() {
  const [authed, setAuthed] = useState<boolean>(isAuthenticated());
  const [user, setUser] = useState<User | null>(getUser());

  useEffect(() => {
    const onChange = () => {
      setAuthed(isAuthenticated());
      setUser(getUser());
    };
    window.addEventListener("auth-changed", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("auth-changed", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  return { isAuthenticated: authed, user };
}
