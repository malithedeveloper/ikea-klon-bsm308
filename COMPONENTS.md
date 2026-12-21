# Bileşen ve store haritası

Hangi parçanın nerede kullanıldığını gösterir. Tablolar kaynak koddan çıkarılmıştır.

## Moleküller (24)

| Bileşen | Kullanıldığı yer |
| --- | --- |
| `AccordionItem` | `pages/sss`, `pages/urun/[id]` |
| `AddressCard` | `OrderDetails`, `pages/hesabim/adresler`, `pages/odeme/adres` |
| `BaseDialog` | `AccountDrawer`, `AddressModal`, `CategoryMenu`, `LocationDrawer`, `LoginModal`, `MiniCart`, `ProductFilters`, `QuickViewModal` |
| `Breadcrumb` | `pages/arama`, `pages/favoriler`, `pages/kampanya/[slug]`, `pages/kampanya/index`, `pages/kategori/[slug]`, `pages/magazalar/[slug]`, `pages/magazalar/index`, `pages/sepet`, `pages/seri/[slug]`, `pages/seri/index`, `pages/urun/[id]`, `pages/urunler` |
| `CartItem` | `pages/sepet` |
| `ColorPicker` | `ProductBuyBox`, `ProductCard` |
| `EmptyState` | `MiniCart`, `ProductGrid`, `ReviewSection`, `pages/favoriler`, `pages/hesabim/adresler`, `pages/hesabim/siparisler/[id]`, `pages/hesabim/siparisler/index`, `pages/hesabim/yorumlar`, `pages/index`, `pages/kampanya/index`, `pages/magazalar/[slug]`, `pages/magazalar/index`, `pages/odeme/adres`, `pages/sepet`, `pages/seri/index`, `pages/siparis-onayi/[id]`, `pages/sss`, `pages/urun/[id]` |
| `FavoriteButton` | `ProductBuyBox`, `ProductCard` |
| `FormField` | `AddressModal`, `LocationDrawer`, `LoginForm`, `RegisterForm`, `ReviewSection`, `pages/hesabim/index`, `pages/iletisim`, `pages/magazalar/index`, `pages/odeme/kart`, `pages/sifremi-unuttum` |
| `ImageCard` | `pages/kampanya/index`, `pages/seri/index` |
| `LoadingSpinner` | `HeaderSearch`, `ReviewSection`, `pages/hesabim/adresler`, `pages/hesabim/siparisler/[id]`, `pages/hesabim/siparisler/index`, `pages/hesabim/yorumlar`, `pages/magazalar/index`, `pages/odeme/adres`, `pages/siparis-onayi/[id]` |
| `OrderCard` | `pages/hesabim/siparisler/index` |
| `PaginationNav` | `ProductListing` |
| `ProductLine` | `CheckoutSummary`, `HeaderSearch`, `MiniCart`, `OrderDetails` |
| `ProductPrice` | `CartItem`, `ProductBuyBox`, `ProductCard` |
| `ProductSort` | `ProductFilters` |
| `QuantitySelector` | `CartItem`, `ProductBuyBox` |
| `ReviewItem` | `ReviewSection`, `pages/hesabim/yorumlar` |
| `SearchBar` | `HeaderSearch`, `pages/arama` |
| `StarInput` | `ReviewSection` |
| `StepIndicator` | `layouts/checkout` |
| `StoreCard` | `pages/magazalar/index` |
| `SummaryRows` | `CheckoutSummary`, `MiniCart`, `OrderDetails`, `pages/sepet` |
| `ToastMessage` | `AppOverlays` |

## Organizmalar (29)

| Bileşen | Kullanıldığı yer |
| --- | --- |
| `AccountDrawer` | `AppOverlays` |
| `AccountNav` | `AccountDrawer`, `layouts/account` |
| `AddressModal` | `pages/hesabim/adresler`, `pages/odeme/adres` |
| `AppFooter` | `layouts/default` |
| `AppHeader` | `layouts/default` |
| `AppOverlays` | `app` |
| `CategoryMenu` | `AppHeader` |
| `CheckoutSummary` | `pages/odeme` |
| `CompareTray` | `ProductListing` |
| `HeaderSearch` | `AppHeader` |
| `HeroBanner` | `pages/index` |
| `IkeaRoomCollage` | `pages/index` |
| `LinkStrip` | `pages/index` |
| `LocationDrawer` | `AppOverlays` |
| `LoginForm` | `LoginModal`, `pages/giris` |
| `LoginModal` | `AppOverlays` |
| `MiniCart` | `AppOverlays` |
| `NavigationMenu` | `AppHeader` |
| `OrderDetails` | `pages/hesabim/siparisler/[id]`, `pages/siparis-onayi/[id]` |
| `ProductBuyBox` | `QuickViewModal`, `pages/urun/[id]` |
| `ProductCard` | `ProductCarousel`, `ProductGrid` |
| `ProductCarousel` | `pages/index`, `pages/urun/[id]` |
| `ProductFilters` | `ProductListing` |
| `ProductGallery` | `pages/urun/[id]` |
| `ProductGrid` | `ProductListing`, `pages/favoriler`, `pages/index` |
| `ProductListing` | `pages/arama`, `pages/kampanya/[slug]`, `pages/kategori/[slug]`, `pages/seri/[slug]`, `pages/urunler` |
| `QuickViewModal` | `AppOverlays` |
| `RegisterForm` | `pages/kayit` |
| `ReviewSection` | `pages/urun/[id]` |

## Atomlar (17)

| Bileşen | Kullanıldığı yer |
| --- | --- |
| `AppBadge` | `AppHeader` |
| `AppButton` | `AccountDrawer`, `AddressModal`, `AppFooter`, `EmptyState`, `IkeaRoomCollage`, `LocationDrawer`, `LoginForm`, `MiniCart`, `ProductBuyBox`, `ProductCarousel`, `ProductFilters`, `ProductGallery`, `RegisterForm`, `ReviewSection`, `error`, `pages/favoriler`, `pages/hesabim/adresler`, `pages/hesabim/index`, `pages/iletisim`, `pages/index`, `pages/odeme/adres`, `pages/odeme/kargo`, `pages/odeme/kart`, `pages/sepet`, `pages/sifremi-unuttum`, `pages/siparis-onayi/[id]` |
| `AppCheckbox` | `ProductCard`, `ProductFilters`, `pages/odeme/kart` |
| `AppIcon` | `AccordionItem`, `AccountNav`, `AppHeader`, `BaseDialog`, `CategoryMenu`, `EmptyState`, `FavoriteButton`, `IkeaRoomCollage`, `LinkStrip`, `PaginationNav`, `ProductBuyBox`, `ProductCard`, `ProductCarousel`, `ProductFilters`, `ProductGallery`, `QuantitySelector`, `SearchBar`, `StepIndicator`, `StoreCard`, `ToastMessage`, `pages/hesabim/adresler`, `pages/index`, `pages/odeme/adres` |
| `AppInput` | `AddressModal`, `LoginForm`, `RegisterForm`, `pages/hesabim/index`, `pages/iletisim`, `pages/odeme/kart`, `pages/sifremi-unuttum` |
| `AppLogo` | `AppHeader`, `CategoryMenu`, `layouts/auth`, `layouts/checkout` |
| `AppPrice` | `CartItem`, `CompareTray`, `OrderCard`, `ProductLine`, `ProductPrice`, `SummaryRows`, `pages/odeme/kargo`, `pages/odeme/kart` |
| `AppProgress` | `LinkStrip`, `pages/sepet` |
| `AppRadio` | `ProductFilters`, `ProductSort`, `pages/odeme/adres`, `pages/odeme/kargo`, `pages/odeme/kart` |
| `AppRating` | `ProductBuyBox`, `ReviewItem`, `ReviewSection` |
| `AppSelect` | `AddressModal`, `LocationDrawer`, `pages/magazalar/index` |
| `AppSkeleton` | `ProductGrid` |
| `AppSpinner` | `LoadingSpinner` |
| `AppTag` | `ImageCard`, `OrderCard`, `ProductCard`, `pages/hesabim/siparisler/[id]`, `pages/kampanya/[slug]` |
| `AppTextarea` | `AddressModal`, `ReviewSection`, `pages/iletisim` |
| `ColorSwatch` | `ColorPicker`, `ProductFilters` |
| `StockDot` | `ProductBuyBox`, `ProductCard` |

## Pinia store'ları (5)

| Store | Kullanıldığı yer |
| --- | --- |
| Auth | AccountDrawer, AddressModal, AppFooter, AppHeader, LoginForm, RegisterForm, ReviewSection, composables/useAddresses, composables/useOrders, composables/useReviews, composables/useSession, middleware/auth, middleware/guest, pages/hesabim/index, pages/sifremi-unuttum |
| Cart | AppHeader, CheckoutSummary, IkeaRoomCollage, MiniCart, ProductBuyBox, ProductCard, composables/useCheckout, composables/useSession, middleware/cart-not-empty, pages/odeme/kargo, pages/odeme/kart, pages/sepet |
| Favorites | AppHeader, ProductBuyBox, ProductCard, composables/useSession, pages/favoriler |
| Catalog | AppFooter, AppHeader, app, pages/index, pages/kampanya/index, pages/kategori/[slug], pages/seri/index, pages/urunler |
| Ui | AppHeader, AppOverlays, CompareTray, LocationDrawer, ProductBuyBox, ProductCard, ProductFilters, ReviewSection, composables/useSession, composables/useToast |
