# YELP KAMP — Azərbaycan turizm platforması

React + Vite frontend, Express + Mongoose REST API və MongoDB. Məkanlar, turlar,
otellər və rəylər bazadan gəlir; müştərilər qeydiyyatdan keçib tur və otel
rezervasiyası edir, sevimliləri və bildirişləri idarə edir, admin isə bütün
məlumatları və sifarişləri idarə edir.

## İşə salma

İki terminalda (əvvəlcə API, sonra frontend):

```sh
bun install
cp .env.example .env      # SESSION_SECRET-i mütləq dəyişin

bun run server            # API: http://127.0.0.1:4000/api/health
bun run dev               # Sayt: http://127.0.0.1:5318
```

`bun run server` ilk işə salmada boş bazaya demo məlumatları (məkanlar, turlar,
otellər, rəylər, demo hesablar, nümunə rezervasiyalar) yazır. Yenidən seed
etmək üçün `bun run seed`.

### MongoDB və sessiyalar

Lokal maşında `mongod` quraşdırılmayıbsa, `.env`-də `USE_MEMORY_DB=1` saxlayın —
API `mongodb-memory-server` ilə real mongod prosesini yaddaşda işlədəcək
(məlumatlar yalnız API işləyən müddətdə qalır; ilk işə salma ~800 MB binary yükləyir).
Normal MongoDB üçün `USE_MEMORY_DB`-i silin və `MONGODB_URI`-ni göstərin.

Sessiyalar `connect-mongo` ilə həmin MongoDB-də `sessions` kolleksiyasında
saxlanılır; API yenidən başlasa da sessiya davam edir (baza daimidirsə).

### Demo hesablar

| Rol | E-mail | Şifrə |
| --- | --- | --- |
| Admin | `admin@yelpkamp.az` | `Admin123!` |
| Müştəri | `aysel@example.com` | `Customer123!` |

Müştəri paneli: `/hesab`. Admin panel: `/admin`.

## Skriptlər

| Əmr | Nə edir |
| --- | --- |
| `bun run dev` | Vite dev server + Cloudflare Worker (5318) |
| `bun run build` | Frontend build (`dist/client`, `dist/yelp_kamp`) |
| `bun run server` | Express API (4000) |
| `bun run server:dev` | API, `tsx watch` ilə |
| `bun run seed` | Demo məlumatları upsert edir |
| `bun run typecheck` | Frontend və backend TypeScript yoxlaması |

## Müştəri paneli (`/hesab`)

- **Şəxsi məlumatlar** — ad/soyad, e-mail, telefon; `PATCH /api/auth/me` ilə yenilənir.
- **Sifarişlərim** — tur və otel rezervasiyaları, tarixlər, status, ümumi məbləğ və ləğv.
- **Sevimlilər** — məkan və otel kartlarındakı ürək düyməsi ilə yadda saxlanılır.
- **Bildirişlər** — rezervasiya yaradıldıqda, ləğv edildikdə və status dəyişdikdə yaranır.
- Çıxış (`POST /api/auth/logout`) sessiyanı MongoDB-dən silir və cookie-ni təmizləyir.

### Rezervasiyalar

- **Tur**: tur, tarix, böyük/uşaq sayı. Məbləğ = qiymət × böyük + qiymət × 0.75 × uşaq.
- **Otel**: giriş/çıxış tarixi, qonaq sayı, otaq növü (Standart / Deluxe / Suite).
  Gecə sayı və otaq sayı (qonaq tutumuna görə) avtomatik hesablanır; qiymət
  serverdə yenidən yoxlanılır.

## Admin panel (`/admin`)

- Turlar, otellər və məkanlar üzərində yaratma, redaktə və silmə.
- Bütün sifarişlər (tur və otel) və status dəyişmə: `pending`, `confirmed`, `completed`, `cancelled`.
- Müştəri siyahısı: əlaqə məlumatları, qeydiyyat tarixi və sifariş sayı.
- Rəylər: bütün müştəri rəyləri, tur adı, reytinq və silmə (silmədə tur reytinqi yenidən hesablanır).

## API

Bütün cavablar JSON-dur. Autentifikasiya `HttpOnly` sessiya cookie-si ilə işləyir —
brauzer `credentials: 'include'` göndərir, token yoxdur. Qorunan route-lar giriş tələb edir.

| Metod və yol | Giriş | Nə edir |
| --- | --- | --- |
| `GET /api/health` | — | API və DB vəziyyəti |
| `POST /api/auth/register` | — | Qeydiyyat və sessiya yaradılması |
| `POST /api/auth/login` | — | Giriş, sessiya cookie-si |
| `POST /api/auth/logout` | — | Sessiyanı silir |
| `GET /api/auth/me` | sessiya | Cari istifadəçi + sevimlilər |
| `PATCH /api/auth/me` | sessiya | Profil yenilənməsi |
| `GET /api/bootstrap` | — | Məkanlar, turlar, otellər, rəylər |
| `POST /api/bookings` | müştəri | Tur rezervasiyası |
| `POST /api/bookings/hotel` | müştəri | Otel rezervasiyası |
| `GET /api/bookings/me` | müştəri | Öz sifarişləri |
| `PATCH /api/bookings/:id/cancel` | müştəri | Öz sifarişini ləğv edir |
| `GET /api/account/favorites` | müştəri | Sevimlilər |
| `POST /api/account/favorites` | müştəri | Sevimliyə əlavə et |
| `DELETE /api/account/favorites/:type/:slug` | müştəri | Sevimilidən çıxar |
| `GET /api/account/notifications` | müştəri | Bildirişlər + oxunmamış sayı |
| `PATCH /api/account/notifications/read-all` | müştəri | Hamısını oxunmuş et |
| `PATCH /api/account/notifications/:id/read` | müştəri | Bir bildirişi oxu |
| `POST /api/reviews` | müştəri | Tur rəyi (reytinq avtomatik yenilənir) |
| `GET /api/admin/bookings` | admin | Bütün sifarişlər |
| `PATCH /api/admin/bookings/:id` | admin | Status dəyişmə + bildiriş |
| `GET /api/admin/customers` | admin | Müştəri siyahısı |
| `GET/POST /api/admin/destinations` | admin | Məkanlar |
| `PATCH/DELETE /api/admin/destinations/:slug` | admin | Məkan redaktə/silmə |
| `GET/POST /api/admin/tours` | admin | Turlar |
| `PATCH/DELETE /api/admin/tours/:slug` | admin | Tur redaktə/silmə |
| `GET/POST /api/admin/hotels` | admin | Otellər |
| `PATCH/DELETE /api/admin/hotels/:slug` | admin | Otel redaktə/silmə |
| `GET /api/admin/reviews`, `DELETE /api/admin/reviews/:id` | admin | Rəylər |

## Struktur

- `src/` — React frontend. Səhifələr məlumatı `useContent()` ilə `/api/bootstrap`-dan
  alır; API əlçatmaz olanda `src/content/` demo məlumatı fallback kimi göstərilir.
- `src/lib/api.ts` — `credentials: 'include'` ilə API client.
- `src/lib/auth.tsx` — sessiya, profil, çıxış, sevimli idarəsi.
- `src/lib/rooms.ts` — otel otaq növləri və qiymət önizləməsi.
- `src/components/BookingDialog.tsx`, `HotelBookingDialog.tsx`, `OrdersList.tsx`.
- `server/src/session.ts` — cookie adı, ömrü və sessiya rotasiyası.
- `server/src/models.ts` — Users, Destinations, Tours, Hotels, Bookings, Reviews, Notifications.
- `server/src/routes/` — `auth`, `content`, `bookings`, `account`, `admin`.
- `server/src/schemas.ts` — Zod validasiya sxemləri.
- `server/src/rooms.ts` — otaq növləri və otel məbləğinin hesablanması.

## Təhlükəsizlik

- `express-session` + `connect-mongo`: sessiya `HttpOnly`, `SameSite=Lax` cookie-də,
  məlumat MongoDB-də; girişdə sessiya id-si yenilənir (session fixation qarşısı).
- Şifrələr bcrypt (12 raund) ilə hash-lənir; API `passwordHash` qaytarmır.
- Bütün qorunan route-lar sessiya + rol yoxlamasından keçir; müştəri yalnız öz
  sifarişlərini, sevimlilərini və bildirişlərini görür.
- Zod validasiyası, mərkəzləşdirilmiş xəta handler-i, `helmet`, məhdud CORS
  (`CLIENT_ORIGIN`, `credentials`) və rate limit aktivdir.
- `.env` git-ə düşmür; production-da `NODE_ENV=production`, HTTPS və uzun
  `SESSION_SECRET` istifadə edin (cookie o zaman `Secure` olur).
