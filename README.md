# AutoParts Pro

Next.js 14 App Router asosidagi production-ga yaqin avtomobil qismlari do‘koni full-stack web ilovasi.

## Tech stack
- Next.js 14+ App Router
- TypeScript
- Tailwind CSS
- MongoDB Atlas + Mongoose
- NextAuth Credentials JWT session
- Zustand cart store
- React Hook Form + Zod
- Cloudinary optional
- Face verification architecture with browser descriptor + server match

## Main features
- Public storefront
- Products search/filter/sort/pagination
- Product details + related products
- Persistent cart
- Checkout and order history
- Admin dashboard
- Product/Category/Order/User APIs
- Admin login face verification majburiy
- User face enrollment optional

## Environment variables
`.env.local`

```env
MONGODB_URI=
MONGODB_DB=autoparts_store
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=super-secret-nextauth-key
FACE_TOKEN_SECRET=another-secret-for-face-token
FACE_MATCH_THRESHOLD=0.55
NEXT_PUBLIC_APP_URL=http://localhost:3000
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
ADMIN_FACE_DESCRIPTOR_JSON=[]
```

## Installation
```bash
npm install
npm run seed
npm run dev
```

## Seed data
Seed quyidagilarni yaratadi:
- 11 ta category
- 24 ta product
- 1 ta admin
- 2 ta user
- 2 ta test order

### Test credentials
Admin:
- email: `admin@autopartspro.uz`
- password: `Admin123!`

User:
- email: `ali@example.com`
- password: `User123!`

## Important admin face note
Admin login uchun face verification majburiy. Shuning uchun seed vaqtida `ADMIN_FACE_DESCRIPTOR_JSON` ga 128 ta number array berilsa, admin darrov face-login bilan ishlaydi.
Agar bo‘sh qoldirilsa, admin user yaratiladi lekin `faceRegistered=false` bo‘ladi. Production holatda admin face descriptor secure enrollment jarayoni orqali oldindan kiritiladi.

## Face verification implementation note
Ushbu loyiha real ishlaydigan oqimni beradi:
1. Browser descriptor oladi
2. Server descriptorni MongoDB dagi descriptor bilan solishtiradi
3. Match bo‘lsa qisqa umrli `faceToken` beradi
4. NextAuth authorize admin login paytida shu tokenni tekshiradi

Demo kod ichida descriptor olish uchun mock generator ishlatilgan. Production holatda `face-api.js` model fayllarini `public/models` ichiga joylashtirib, `mockDescriptorFromVideo()` o‘rniga real descriptor extraction ulang.

## Local development
```bash
npm install
cp .env.example .env.local
npm run seed
npm run dev
```

## Build
```bash
npm run build
```

## Deploy to Vercel
1. GitHub ga push qiling
2. Vercel da project import qiling
3. Environment variables ni kiriting
4. MongoDB Atlas IP/network access ni Vercel uchun oching
5. Deploy qiling

## Vercel notes
- Long-running server yo‘q
- Route Handlers serverless friendly
- Mongoose connection cache ishlatilgan
- Express ishlatilmagan
- Remote image domains `next.config.mjs` da sozlangan

## Project structure
```bash
app/
  (auth)/
  account/
  admin/
  api/
  cart/
  checkout/
  products/
components/
  admin/
  forms/
  shared/
  ui/
lib/
models/
store/
scripts/
types/
middleware.ts
```

## Production hardening tavsiyalari
- Real face-api.js descriptor extraction
- Liveness / anti-spoofing
- Redis-based rate limit
- Audit logging
- Image upload signed Cloudinary flow
- Admin CRUD UI ni kengaytirish
