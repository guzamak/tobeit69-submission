import Image from "next/image";
import logo from "./images/brand/logo-long.png";
import Particles from "@/components/FxCanvas2";
import Link from "next/link";
export default function Home() {
  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-linear-to-b from-chart-1/80 to-chart-1/0">
      <div className="container h-full flex flex-col justify-center items-center space-y-10 ">
        <div className="bg-chart-2 rounded-xl border-chart-3 border px-30 pt-25 pb-20 text-chart-4  flex flex-col justify-center items-center space-y-10 relative">
          <div className="absolute w-96 -top-22">
            <Image src={logo} alt="" className="object-cover drop-shadow-[1px_1px_0_#61848c] drop-shadow-[-1px_1px_0_#61848c] drop-shadow-[1px_-1px_0_#61848c] drop-shadow-[-1px_-1px_0_#61848c]" />
          </div>

          <Link
          href={"https://docs.google.com/document/d/1ZwInbpk3_3V2ec8m9ZWQ-o65DdRwcnL1KUs_4KQWHjo/edit?tab=t.0"}
          target="_blank"
            className="text-xl flex items-center justify-center gap-3  py-5 w-96
        transition cursor-pointer font-kmitl-2020 rounded-lg
        font-semibold text-chart-1 bg-chart-4 hover:scale-[101%] duration-75 ease-in"
          >
            ดาวโหลดรายละเอียด
          </Link>
          <Link
          href={"/dashboard"}
            className="text-xl flex items-center justify-center gap-3  py-5 w-96
        transition cursor-pointer font-kmitl-2020 rounded-lg
        font-semibold text-chart-1 bg-chart-4 hover:scale-[101%] duration-75 ease-in"
          >
            ส่งโปรเจกต์ hackathon
          </Link>
        </div>
      </div>
      {/* far far aways */}
      <div className="opacity-10 pointer-events-none">
        <Particles />
      </div>
      <div className="opacity-30 pointer-events-none">
        <Particles />
      </div>
    </div>
  );
}
