"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Protected({ children }) {
  const router = useRouter();

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      router.push("/login");
    }
  }, []);

  return children;
}
