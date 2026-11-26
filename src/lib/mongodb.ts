import { MongoClient, type Db } from "mongodb";

const DB_NAME = process.env.MONGODB_DB ?? "linknamu";

/** 링크별 클릭 수 문서. _id는 links의 id와 같다. */
export type ClickDoc = { _id: string; count: number; updatedAt: Date };

// 개발 모드의 HMR로 모듈이 다시 로드돼도 연결을 하나만 유지한다.
const globalForMongo = globalThis as unknown as {
  mongoClientPromise?: Promise<MongoClient>;
};

/**
 * MongoDB DB 핸들을 돌려준다.
 * MONGODB_URI가 설정되지 않았으면 null을 돌려주므로, 호출하는 쪽에서 집계를 건너뛴다.
 */
export async function getDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  globalForMongo.mongoClientPromise ??= new MongoClient(uri, {
    // 접속이 안 될 때 요청이 기본값 30초 동안 매달리지 않게 한다.
    serverSelectionTimeoutMS: 5000,
  })
    .connect()
    .catch((error) => {
      // 실패한 연결을 계속 재사용하지 않도록 비워서 다음 요청에서 다시 시도한다.
      globalForMongo.mongoClientPromise = undefined;
      throw error;
    });

  const client = await globalForMongo.mongoClientPromise;
  return client.db(DB_NAME);
}
