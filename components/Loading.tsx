import React from "react";

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-dvh">
      <span className="text-chart-5 text-lg sm:text-xl md:text-2xl font-js-chusri animate-pulse">
        กำลังโหลดข้อมูล...
      </span>
    </div>
  );
}