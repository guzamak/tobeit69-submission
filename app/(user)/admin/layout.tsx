"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function UserAuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status == "loading") return;

    if (!session) {
      router.replace("/signin");
    } else if (session.user.role != "ADMIN") {
      router.replace("/dashboard");
    }
  }, [session, status, router]);


  return<>{children}</>;
}
