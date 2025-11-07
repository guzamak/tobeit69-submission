"use client";

import { useSession, signOut } from "next-auth/react";

export default function UserInfo() {
  const { data: session } = useSession();

  return (
    <div className="w-full bg-chart-2 rounded-xl border-chart-3 border p-4 sm:p-6 md:p-8 text-center text-chart-4 font-js-chusri flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0">
      {session && (
        <>
          <div className="text-center sm:text-left">
            <p className="text-xl sm:text-2xl md:text-3xl">{session.user?.groupName}</p>
            <p className="text-sm sm:text-base md:text-md text-chart-5">{session.user?.username}</p>
          </div>

          <button
            onClick={() => signOut({ callbackUrl: "/signin" })}
            className="w-32 sm:w-40 md:w-48 py-2 sm:py-2.5 px-4 bg-red-600/50 text-white font-semibold rounded-lg hover:bg-red-700/50 transition cursor-pointer text-sm sm:text-base"
          >
            ออกจากระบบ
          </button>
        </>
      )}
    </div>
  );
}
