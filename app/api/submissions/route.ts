import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { uploadDocument } from "@/lib/upload";
import serverAuth from "@/lib/serverAuth";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const { currentUser } = await serverAuth(req);

    const file = formData.get("file") as File | null;
    const githubUrl = formData.get("githubUrl") as string | null;
    const diversifierRaw = formData.get("diversifier") as string | null;

    const userId = currentUser?.id;
    console.log(file, githubUrl, userId);

    if (!file || !githubUrl || !userId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const diversifier = diversifierRaw ? JSON.parse(diversifierRaw) : null;

    const filename = await uploadDocument(userId, file);

    const fileUrl = `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/uploads/${filename}`;

    // Upsert: update if a submission already exists for this user, otherwise create
    const submission = await prisma.submission.upsert({
      where: { userId },
      update: {
        fileUrl,
        diversifier,
        githubUrl,
      },
      create: {
        fileUrl,
        diversifier,
        githubUrl,
        userId,
      },
    });

    return NextResponse.json({ success: true, submission });
  } catch (err: unknown) {
    console.error("Upload failed:", err);
    return NextResponse.json(
      { error: "Upload failed", details: err instanceof Error ? err.message : String(err) },
      { status: 500 }
    );
  }
}


export async function GET(req: NextRequest) {
  try {
    const { currentUser } = await serverAuth(req);

    const userSubmissions = await prisma.submission.findMany({
      where: { userId: currentUser.id },
      include: { user: true },
    });

    return NextResponse.json({ submissions: userSubmissions });
  } catch (err: unknown) {
    console.error("Failed to fetch submissions:", err);
    return NextResponse.json(
      { error: "Failed to fetch submissions", details: err instanceof Error ? err.message : String(err) },
      { status: 500 }
    );
  }
}