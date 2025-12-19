"use client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

export default function Header() {
  const router = useRouter();

  function logout() {
    localStorage.removeItem("token");
    router.push("/login");
  }

  return (
    <header className="flex justify-end bg-white border-b p-4">
      <Button onClick={logout}>Logout</Button>
    </header>
  );
}
