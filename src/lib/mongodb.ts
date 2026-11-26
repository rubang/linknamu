import { MongoClient, type Db } from "mongodb";

const DB_NAME = process.env.MONGODB_DB ?? "linknamu";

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

  globalForMongo.mongoClientPromise ??= new MongoClient(uri).connect();
  const client = await globalForMongo.mongoClientPromise;
  return client.db(DB_NAME);
}
