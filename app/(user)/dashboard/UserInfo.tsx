"use client";

import React from "react";
import { useSession, signOut } from "next-auth/react";

export default function UserInfo() {
  const { data: session } = useSession();

  return (
      <div className="w-full bg-chart-2 rounded-xl border-chart-3 border p-8 text-center text-chart-4 font-js-chusri flex justify-between items-center">
        {session ? (
          <>
            <p className="text-3xl">{session.user?.username}</p>
            <button
              onClick={() => signOut({ callbackUrl: "/signin" })}
              className="w-48 py-2 px-4 bg-red-600/50 text-white font-semibold rounded-lg hover:bg-red-700/50 transition cursor-pointer"
            >
              Logout
            </button>
          </>
        ) : (
          <p className="text-gray-500">You are not logged in.</p>
        )}
      </div>
  );
}
