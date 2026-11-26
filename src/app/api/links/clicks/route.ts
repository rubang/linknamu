import { connection } from "next/server";
import { links } from "@/data/profile";
import { getDb, type ClickDoc } from "@/lib/mongodb";

/** 등록된 모든 링크의 현재 클릭 수를 한 번에 돌려준다. 기록이 없는 링크는 0이다. */
export async function GET() {
  // 빌드 때 미리 만들어 두지 않고 요청마다 DB에서 최신 값을 읽는다.
  await connection();

  const counts: Record<string, number> = Object.fromEntries(links.map((l) => [l.id, 0]));
  const headers = { "Cache-Control": "no-store" };

  try {
    const db = await getDb();
    if (!db) {
      return Response.json({ counts, reason: "MONGODB_URI not set" }, { headers });
    }

    const docs = await db
      .collection<ClickDoc>("clicks")
      .find({ _id: { $in: Object.keys(counts) } }, { projection: { count: 1 } })
      .toArray();

    for (const doc of docs) counts[doc._id] = doc.count;
    return Response.json({ counts }, { headers });
  } catch (error) {
    console.error("[clicks] 클릭 수 조회 실패", error);
    return Response.json({ counts, reason: "db error" }, { status: 503, headers });
  }
}
