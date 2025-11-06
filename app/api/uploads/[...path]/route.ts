// app/api/images/[...path]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getPresignedUrl } from "@/lib/upload";

export async function GET(req: NextRequest, { params }: { params: { path: string[] } }) {
  try {
    const filePath = params.path.join("/");

    if (!filePath) {
      return NextResponse.json({ error: "ไม่พบไฟล์" }, { status: 400 });
    }

    const url = await getPresignedUrl(filePath);

    return NextResponse.redirect(url);
  } catch (err) {
    console.error("Failed to generate presigned URL:", err);
    return NextResponse.json({ error: "ไม่สามารถสร้าง URL ได้" }, { status: 500 });
  }
}