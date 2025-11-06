"use client";

import { SessionProvider, useSession } from "next-auth/react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function UserAuthenticatedLayout({
children,
}: {
children: React.ReactNode;
}) {
return ( <SessionProvider> <AuthGuard>{children}</AuthGuard> </SessionProvider>
);
}

function AuthGuard({ children }: { children: React.ReactNode }) {
const { data: session, status } = useSession();
const router = useRouter();

useEffect(() => {
if (status === "unauthenticated") {
router.push("/signin");
}
}, [status, router]);

if (status === "loading") {
return <p>Loading...</p>; // or a spinner
}

if (status === "authenticated") {
return <>{children}</>;
}

return null; // unauthenticated, will redirect
}
