import { auth } from "@clerk/nextjs/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return Response.json({ isAdmin: false }, { status: 200 });
    }

    const user = await prisma.user.findUnique({
      where: { clerkUserId: userId },
    });

    const isAdmin = user?.role === "admin";
    return Response.json({ isAdmin }, { status: 200 });
  } catch (error) {
    console.error("Error checking admin status:", error);
    return Response.json({ isAdmin: false }, { status: 200 });
  }
}
