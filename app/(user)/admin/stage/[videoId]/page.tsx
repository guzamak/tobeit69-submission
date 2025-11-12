"use client";

import React from "react";

export default function StagePage() {
  // You can replace this with your actual video URL or dynamic data later
  const videoUrl =
    "https://tobeit69-main.it23.dev/api/images/test/VALORANT_2567-11-19_21-05-07.mp4";

  return (
    <div className="font-kmitl-2020 text-chart-4 min-h-screen flex flex-col items-center justify-center p-6 bg-chart-1">
      <div className="w-full max-w-3xl bg-chart-2 border border-chart-3 rounded-2xl shadow-lg p-4 flex flex-col items-center gap-4">
        <h1 className="text-xl font-semibold text-chart-4">
          🎥 วิดีโอโครงการของคุณ
        </h1>

        <div className="w-full rounded-xl overflow-hidden border border-chart-3 bg-black">
          <video
            src={videoUrl}
            controls
            className="w-full h-auto rounded-xl max-h-[480px]"
          />
        </div>

        <p className="text-sm text-chart-5 text-center">
          คลิก ▶ เพื่อรับชมวิดีโอที่ส่งเข้าประกวด
        </p>
      </div>
    </div>
  );
}