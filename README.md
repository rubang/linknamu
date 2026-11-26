# 링크나무

내 모든 링크를 한 페이지에 모아 두고, 하나의 URL로 공유하는 서비스입니다.

## 실행

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인합니다.

## 프로필과 링크 수정

`src/data/profile.ts`에서 이름, 소개, 프로필 사진, 링크 목록을 바꿉니다.
프로필 사진은 `public/`에 넣고 `imageUrl`에 경로를 적습니다.
링크의 `id`는 클릭 수를 집계하는 키이므로 한번 정하면 바꾸지 않습니다.

## 클릭 수 집계 (MongoDB Atlas)

프로젝트 루트에 `.env.local`을 만들고 아래 값을 넣습니다. 이 파일은 커밋하지 않습니다.

```
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/?retryWrites=true&w=majority
MONGODB_DB=linknamu   # 생략하면 linknamu
```

링크를 클릭하면 `POST /api/links/{id}/click`이 호출되고 `clicks` 컬렉션의 `{ _id: 링크 id, count }` 문서가 1 증가합니다.
`MONGODB_URI`가 없으면 페이지는 정상 동작하고 집계만 건너뜁니다.

Vercel에 배포할 때는 같은 값을 프로젝트의 Environment Variables에 등록합니다.

## 구조

```
src/
  app/
    page.tsx                         메인 페이지
    api/links/[id]/click/route.ts    클릭 수 집계 API
  components/
    ProfileHeader.tsx                프로필 사진·이름·소개
    LinkCard.tsx                     링크 카드 (클릭 시 집계 요청)
  data/profile.ts                    프로필·링크 데이터
  lib/mongodb.ts                     MongoDB 연결
```
