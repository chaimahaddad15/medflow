import { useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";   // npm i jwt-decode

interface AuthUser {
  id: string;
  clinicId: string;
  role: string;
}

export const useAuth = () => {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const decoded: any = jwtDecode(token);
      setUser({
        id: decoded.sub || decoded.id || decoded.userId,
        clinicId: decoded.clinicId,
        role: decoded.role,
      });
    } catch {
      setUser(null);
    }
  }, []);

  return { user };
};