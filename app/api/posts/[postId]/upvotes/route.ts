import prismaClient from "@/app/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ postId: string }> }
) {
  try {
    const { postId } = await params; // ✅ cleaner + correct typing
    const id = parseInt(postId);

    if (isNaN(id)) {
      return NextResponse.json({ error: "Invalid post ID" }, { status: 400 });
    }

    const updatedPost = await prismaClient.vyakti.update({
      where: { id },
      data: {
        upvotes: { increment: 1 },
      },
      select: {
        id: true,
        upvotes: true,
      },
    });

    return NextResponse.json(updatedPost, { status: 200 });
  } catch (error) {
    console.error("Error updating upvote:", error);
    return NextResponse.json({ error: "Failed to update upvote" }, { status: 500 });
  }
}