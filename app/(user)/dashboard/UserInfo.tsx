"use client";

import { useSession, signOut } from "next-auth/react";

export default function UserInfo() {
  const { data: session } = useSession();

  return (
    <div className="w-full bg-chart-2 rounded-xl border-chart-3 border p-8 text-center text-chart-4 font-js-chusri flex justify-between items-center">
      {session && (
        <>
          <div>
            <p className="text-3xl">{session.user?.groupName}</p>
            <p className="text-md text-chart-5">{session.user?.username}</p>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/signin" })}
            className="w-24 md:w-48 py-2 px-4 bg-red-600/50 text-white font-semibold rounded-lg hover:bg-red-700/50 transition cursor-pointer"
          >
            ออกจากระบบ
          </button>
        </>
      )}
    </div>
  );
}
