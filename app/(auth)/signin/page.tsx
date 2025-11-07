"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";
import logo from "../../images/brand/logo-long.png";
import Image from "next/image";
import Particles from "@/components/FxCanvas2";
import Toaster from "@/components/Toaster";
import { toast } from "react-toastify";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        redirect: false,
        username,
        password,
      });

      if (result?.error) {
        toast.error(result?.error);
      } else {
        toast.success("เข้าสู่ระบบสำเร็จ");
        window.location.href = "/dashboard";
      }
    } catch (err) {
      console.error("Login error:", err);
      toast.error("เกิดข้อผิดพลาด โปรดลองอีกครั้ง");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-linear-to-b from-chart-1/80 to-chart-1/0 relative">
      <Toaster />
      <div className="container h-full flex flex-col justify-center items-center space-y-6 sm:space-y-8 md:space-y-10 relative z-10 px-4 sm:px-6 md:px-0">
        <div className="bg-chart-2 rounded-xl border border-chart-3 px-6 sm:px-8 md:px-10 py-8 sm:py-10 md:py-12 text-chart-4 flex flex-col justify-center items-center space-y-6 sm:space-y-8 md:space-y-10 relative w-full max-w-sm sm:max-w-md md:max-w-lg">
          <div className="absolute w-48 sm:w-64 md:w-80  -top-12 sm:-top-16 md:-top-20 ">
            <Image
              src={logo}
              alt="Logo"
              className="object-cover drop-shadow-[1px_1px_0_#61848c] drop-shadow-[-1px_1px_0_#61848c] drop-shadow-[1px_-1px_0_#61848c] drop-shadow-[-1px_-1px_0_#61848c]"
            />
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-chart-2 rounded-xl w-full space-y-4 sm:space-y-5"
          >
            <div className="flex flex-col space-y-2 sm:space-y-3">
              <label htmlFor="username" className="font-js-chusri text-lg sm:text-xl">
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="p-2 sm:p-3 rounded-md w-full bg-chart-2 border border-chart-3 focus:ring-0 focus:outline-0 text-chart-5 text-base sm:text-lg"
              />
            </div>

            <div className="flex flex-col space-y-2 sm:space-y-3">
              <label htmlFor="password" className="font-js-chusri text-lg sm:text-xl">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="p-2 sm:p-3 rounded-md w-full bg-chart-2 border border-chart-3 focus:ring-0 focus:outline-0 text-chart-5 text-base sm:text-lg"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="text-sm sm:text-md md:text-lg flex items-center justify-center mt-4 sm:mt-5 py-2 sm:py-3 w-full 
              transition cursor-pointer font-kmitl-2020 rounded-lg
              font-semibold text-chart-1 bg-chart-4 hover:scale-[101%] duration-75 ease-in"
            >
              {loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
            </button>
          </form>
        </div>
      </div>

      <div className="absolute inset-0 z-0 pointer-events-none opacity-15">
        <Particles />
      </div>
    </div>
  );
}
