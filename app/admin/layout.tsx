import { redirect } from "next/navigation";
// import Nav from "@/app/landing/components/nav";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
export default async function UserAuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return redirect("/signin");
  }
  if (session.user.role == "ADMIN") {
    return redirect("/dashboard");
  }
  return (
    <div>
      <div className="z-10 relative">{children}</div>
    </div>
  );
}