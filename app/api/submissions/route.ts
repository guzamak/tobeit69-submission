import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { uploadDocument } from "@/lib/upload";
import serverAuth from "@/lib/serverAuth";
import { submitSchemaNew, submitSchemaUpdate } from "@/schemas/Submit";
import { isEndofSubmission } from "@/lib/time";

//  can custom file size that can upload in next.config.js
export async function POST(req: NextRequest) {
  if (isEndofSubmission()) {
    return NextResponse.json(
      { success: false, error: "หมดเวลาสำหรับส่งสไลด์" },
      { status: 400 }
    );
  }

  try {
    const formData = await req.formData();
    const { currentUser } = await serverAuth();

    const user = await prisma.user.findUnique({
      where: { id: currentUser.id },
      include: { group: true },
    });

    if (!user?.groupId || !user.group) {
      return NextResponse.json(
        { success: false, error: "ผู้ใช้ไม่มีบ้าน" },
        { status: 400 }
      );
    }

    const groupId = user.groupId;
    const groupName = user.group.name;

    const file = formData.get("file") as File | null;
    const githubUrl = formData.get("githubUrl") as string | null;
    const websiteUrl = formData.get("websiteUrl") as string | null;
    const videoUrl = formData.get("videoUrl") as string | null;
    const diversifierRaw = formData.get("diversifier") as string | null;
    const diversifier = diversifierRaw ? JSON.parse(diversifierRaw) : [];

    const existingSubmission = await prisma.submission.findUnique({
      where: { groupId },
    });

    let validate;
    if (existingSubmission && !file) {
      validate = submitSchemaUpdate.safeParse({ githubUrl, websiteUrl, diversifier,videoUrl });
    } else {
      validate = submitSchemaNew.safeParse({ file, githubUrl, websiteUrl, diversifier,videoUrl });
    }

    if (!validate.success) {
      return NextResponse.json(
        {
          success: false,
          error: validate.error.issues?.[0]?.message || "Form validation failed",
        },
        { status: 400 }
      );
    }

    const validatedData = validate.data;
    let fileUrl = existingSubmission?.fileUrl ?? null;

    if (file) {
      const filename = await uploadDocument(groupName, file);

      fileUrl = `${
        process.env.TOBEIT_URL || "https://tobeit69-main.it23.dev"
      }/api/images/${filename}`;
    }

    if (!fileUrl) {
      return NextResponse.json(
        { success: false, error: "กรุณาอัปโหลดไฟล์ PDF ก่อนส่ง!" },
        { status: 400 }
      );
    }

    let submission;
    if (existingSubmission) {
      submission = await prisma.submission.update({
        where: { groupId },
        data: {
          fileUrl,
          githubUrl: validatedData.githubUrl ?? existingSubmission.githubUrl ?? null,
          websiteUrl: validatedData.websiteUrl ?? existingSubmission.websiteUrl ?? null,
          diversifier: validatedData.diversifier ?? existingSubmission.diversifier ?? [],
          videoUrl : validatedData.videoUrl?? existingSubmission.videoUrl ?? null,
        },
      });
    } else {
      submission = await prisma.submission.create({
        data: {
          fileUrl,
          githubUrl: validatedData.githubUrl ?? null,
          websiteUrl: validatedData.websiteUrl ?? null,
          diversifier: validatedData.diversifier ?? [],
          videoUrl : validatedData.videoUrl ?? null,
          group: { connect: { id: groupId } },
        },
      });
    }

    return NextResponse.json({ success: true, submission });
  } catch (err: unknown) {
    console.error("Upload failed:", err);
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}


export async function GET(req: NextRequest) {
  try {
    const { currentUser } = await serverAuth();

    const user = await prisma.user.findUnique({
      where: { id: currentUser.id },
      include: {
        group: {
          include: { submission: true },
        },
      },
    });

    if (!user?.group) {
      return NextResponse.json(
        { success: false, error: "ผู้ใช้ไม่มีบ้าน" },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      submission: user.group.submission,
      groupName: user.group.name,
    });
  } catch (err: unknown) {
    console.error("Failed to fetch submissions:", err);
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}
