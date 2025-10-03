"use client";

import { usePathname, useRouter } from "next/navigation";
import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { adminAuth } from "../actions";
import LoadingComponent from "../components/_loading";

const AuthContext = createContext<{
  id: string;
  email: string;
  fname: string;
  lname: string;
} | null>(null);

export const AdminAuthGuard = ({ children }: { children: ReactNode }) => {
  const [admin, setAdmin] = useState<{
    id: string;
    email: string;
    fname: string;
    lname: string;
  } | null>(null);

  const router = useRouter();
  const pathname = usePathname();

  const authenticateUser = useCallback(async () => {
    try {
      const result = await adminAuth();

      if (result?.ok) {
        const user = result.user;
        setAdmin({
          email: user.email,
          fname: user.fname,
          lname: user.lname,
          id: user._id,
        });
      } else {
        router.replace(`/sign-up`);
      }
    } catch (e) {
      console.log(e);
      router.replace(`/sign-up`);
    }
  }, [router]);

  useEffect(() => {
    authenticateUser();
  }, [pathname, authenticateUser]);

  if (!admin) {
    return <LoadingComponent />;
  }

  return (
    <div>
      <AuthContext.Provider
        value={{
          fname: admin.fname,
          lname: admin.lname,
          email: admin.email,
          id: admin.id,
        }}
      >
        {children}
      </AuthContext.Provider>
    </div>
  );
};

export const useUserData = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useUserData must be used within an AuthProvider");
  }
  return context;
};
