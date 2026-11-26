import type { NextRequest } from "next/server";
import { findLink } from "@/data/profile";
import { getDb, type ClickDoc } from "@/lib/mongodb";

export async function POST(
  _req: NextRequest,
  ctx: RouteContext<"/api/links/[id]/click">,
) {
  const { id } = await ctx.params;

  // 등록된 링크만 집계해서 임의의 키가 DB에 쌓이지 않게 한다.
  if (!findLink(id)) {
    return Response.json({ error: "unknown link" }, { status: 404 });
  }

  try {
    const db = await getDb();
    if (!db) {
      return Response.json({ ok: false, reason: "MONGODB_URI not set" });
    }

    await db
      .collection<ClickDoc>("clicks")
      .updateOne(
        { _id: id },
        { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
        { upsert: true },
      );

    return Response.json({ ok: true });
  } catch (error) {
    console.error("[clicks] 클릭 수 저장 실패", error);
    return Response.json({ ok: false, reason: "db error" }, { status: 503 });
  }
}
