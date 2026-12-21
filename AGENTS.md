# Ajan kuralları

Bu depoda çalışan yapay zekâ ajanları aşağıdaki kurallara uyar.

## Komutlar

- `npm run dev:all`: API ve Nuxt birlikte
- `npm test`, `npm run typecheck`, `npm run build`: iş bitmeden üçü de geçmeli
- `npm run emulators` ardından `npm run seed`: yerel Firebase ve örnek veri

Paket yöneticisi npm'dir. Başka kilit dosyası eklenmez.

## Atomic Design

| Katman | Kullanabilir | Kullanamaz |
| --- | --- | --- |
| `atoms` | HTML, prop, emit | başka bileşen, store, API |
| `molecules` | atomlar, moleküller | organizma, store, API |
| `organisms` | atom, molekül, organizma, store, composable | sayfa |
| `layouts` | bileşenler, slot | sayfa verisi çekmek |
| `pages` | her şey | başka sayfa |

`tests/architecture.test.ts` bunu denetler. Testi geçirmek için kuralı gevşetme, bileşeni doğru katmana taşı.

## Kod

- Yalnızca `<script setup lang="ts">`. Açık `any` yazılmaz.
- Ortak tipler `types/` içinde durur, bileşende yeniden tanımlanmaz.
- Katalog verisi `useApiData` veya `useApi` ile, kullanıcı verisi `useFirebase` üzerinden okunur.
- Tarayıcı verisi (`localStorage`, oturum) `useSession().start()` ile `onMounted` içinde okunur. Setup sırasında okumak hydration hatası çıkarır.
- Yeni sayfa: `usePageSeo`, `routeRules` kaydı, yükleniyor/hata/boş durumları.
- Çekmece ve pencereler `BaseDialog` (yerel `<dialog>`) kullanır.
- Yeni bağımlılık eklemeden önce tarayıcı, Vue ve Nuxt'ın sunduğuna bakılır.

## Güvenlik

- `.env`, anahtar ve kişisel veri repoya, komuta veya sohbete yazılmaz. Örnek değerler `.env.example` içindedir.
- Yeni Firestore koleksiyonu, `firestore.rules` ve `tests/rules.test.ts` ile birlikte gelir.
- Kart bilgisi store'a, Firestore'a veya günlüğe yazılmaz.
- Hedef sitenin API'si çağrılmaz.

## Commit

Conventional Commits, İngilizce ve tek konuya ait. Yapay zekâ katkısı `AI-LOG.md` dosyasında belgelenir.
