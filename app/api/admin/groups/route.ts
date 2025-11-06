// ต้องเปลี่ยนเป็น group
import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import serverAuth from "@/lib/serverAuth";

export async function GET(req: Request) {
  try {
    const { currentUser } = await serverAuth();

    if (currentUser.role !== "ADMIN") {
      return NextResponse.json({ success: false, error: "คุณไม่มีสิทธิ์" }, { status: 403 });
    }

    const groups = await prisma.group.findMany({
      include: {
        submission: true,
        users: {
          select: {
            id: true,
            username: true,
            role: true,
          },
        },
      },
      orderBy: {
        name: "asc",
      },
    });

    return NextResponse.json({ success: true, data: groups });
  } catch (err) {
    console.error("Failed to fetch groups:", err);
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}