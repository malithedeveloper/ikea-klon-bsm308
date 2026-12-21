# Video planı (7,5 dakika)

Hocanın isteği: hem arayüz hem kod görünsün, "store'larım şunlar, moleküllerim bunlar, şurada kullandım" diye gösterilsin. Tam liste [COMPONENTS.md](COMPONENTS.md) içinde.

**Kayıttan önce:** `npm run emulators`, `npm run seed`, `npm run dev:all` açık olsun. VS Code ile tarayıcı yan yana dursun. Vue DevTools'un Pinia sekmesi açık olsun. `.env` dosyasını ekranda açma.

| Süre | Ekran | Anlatılacak |
| --- | --- | --- |
| 0:00-0:30 | Ana sayfa | Hedef site, neden IKEA, kullanılan teknolojiler |
| 0:30-1:15 | Klasörler, `nuxt.config.ts` | Atomic klasörleri, `routeRules`: katalog SSR, bilgi sayfaları SSG, hesap CSR ve nedenleri |
| 1:15-2:30 | Kategori sayfası + kod | `AppButton` ve `AppPrice` (atom) → `ProductPrice` ve `ColorPicker` (molekül) → `ProductCard` (organizma) → `ProductListing` → sayfa. Aynı `ProductListing` beş sayfada kullanılıyor |
| 2:30-3:15 | Filtre, sıralama, 2. sayfa; `useProductFilters.ts` | Filtre URL'de durur, `useApiData` Express'e gider. `server-api/routes/products.ts` göster |
| 3:15-4:30 | Beş store + arayüzdeki yeri | `cart`: rozet, mini sepet, sepet sayfası. `favorites`: kalp. `auth`: üst menüdeki ad. `catalog`: menü ve alt bilgi. `ui`: çekmeceler ve bildirimler |
| 4:30-5:00 | `stores`, `server-api/routes`, `firestore.rules` | Pinia tarayıcıdaki durumdur, Express sunucuda kataloğu verir, Firebase kullanıcı verisini saklar. Üçünün işi ayrı, çakışmaz |
| 5:00-6:30 | Sepet → giriş → adres → kargo → test kartı → onay | `middleware/`, `checkout` layout ve `StepIndicator`, `FormField` + `useFormValidation`. Boş form göndererek hataları göster |
| 6:30-7:00 | Siparişlerim, yorum; `firestore.rules` | `account` layout, veriyi yalnızca sahibi okur |
| 7:00-7:30 | Mobil görünüm, `npm test` | Mobil menü, filtre paneli, testler, bilinen eksikler |

## Sözlü savunmada gelebilecek sorular

**Pinia varken neden Firebase?** Pinia sekme kapanınca silinen bellektir. Firebase kalıcı kayıttır ve başka cihazdan da okunur. Store, veriyi Firebase'den alıp ekrana dağıtır.

**Express ile Firebase neden ikisi birden?** Express herkese aynı kataloğu verir. Kullanıcı verisi Firestore'dadır, erişimi güvenlik kuralları belirler.

**SSR, SSG, CSR farkı?** SSR her istekte sunucuda, SSG derlemede bir kez, CSR tarayıcıda üretir. Ürün sayfası SSR, SSS SSG, sepet CSR.

**Hydration hatasını nasıl önledin?** Tarayıcıya özgü veriyi `onMounted` sonrasında okuyarak. Bkz. `composables/useSession.ts`.

**Molekül ile organizma farkı?** Molekül yalnızca prop alır, emit verir. Organizma store veya composable kullanabilir. `FavoriteButton` molekül, onu store'a bağlayan `ProductCard` organizmadır.

**Biri tarayıcıdan başkasının siparişini okuyabilir mi?** Hayır, `firestore.rules` reddeder. `tests/rules.test.ts` bunu dener.

**Fiyat tarayıcıda değiştirilebilir mi?** Evet, bilinen eksik. Çözümü siparişi sunucuda oluşturup fiyatı katalogdan okumaktır.

**Filtre neden URL'de?** Sayfa paylaşılabilir, geri tuşu çalışır, sunucu aynı filtreyle HTML üretir.
