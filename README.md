# Fikrethan — Portfolyo Sitesi

Next.js (App Router) + TypeScript + Tailwind CSS ile geliştirilmiş, tamamen statik export edilen ve **Decap CMS** üzerinden yönetilen kişisel portfolyo sitesi. Tasarım dili, modern bir kod editörü estetiğinden (terminal pencereleri, monospace tipografi, syntax-highlighting renk paleti) ilham alır.

## Teknik Yığın

- **Next.js 14+** (App Router), `output: "export"` ile tam statik export
- **TypeScript** (`strict: true`)
- **Tailwind CSS** (özel renk paleti / font tanımları için `tailwind.config.ts`)
- **Framer Motion** ile scroll animasyonları ve daktilo (typewriter) efektleri
- **Decap CMS** (git-gateway) — veritabanısız, Git tabanlı içerik yönetimi
- **Formspree** ile iletişim formu (Netlify Forms kullanılmıyor)
- **Netlify** üzerinde deploy

## Kurulum

```bash
npm install
npm run dev
```

Site `http://localhost:3000` adresinde açılır.

### Statik build

```bash
npm run build
```

Çıktı `out/` klasörüne üretilir (Netlify bu klasörü yayınlar).

## İçerik Yapısı

Tüm içerik `content/` klasöründe JSON ve Markdown dosyaları olarak tutulur:

```
content/
├── settings.json               # Hero metni, sosyal linkler, konum, iletişim formu kategorileri
├── about.json                  # whoami / goals.txt terminal metinleri
├── categories/*.md              # Kategori kayıtları (isim + renk + emoji sembol)
├── journey/*.md                 # Yolculuk & deneyim kayıtları
├── skills/*.md                  # Yetenek kayıtları (isim + kategori)
├── projects/*.md                # Proje kayıtları
├── certificates-events/*.md     # Sertifika & etkinlik kayıtları
└── featured/*.md                 # Ana sayfa kaydırıcısındaki öne çıkan içerikler
```

Bu dosyalar doğrudan düzenlenebilir, ancak asıl kullanım şekli **`/admin`** panelidir.

## Decap CMS Paneli

### Yerelde deneme

CMS paneli `git-gateway` backend'i kullanır ve gerçek kimlik doğrulaması için bir Netlify sitesine ihtiyaç duyar. Yerelde önizlemek için `npx decap-server` ile birlikte `public/admin/config.yml` içindeki backend'i geçici olarak `test-repo` olarak değiştirebilirsiniz — **prod için bu değişikliği geri almayı unutmayın.**

### Netlify üzerinde kurulum (bir kereye mahsus, manuel adımlar)

1. Bu repoyu Netlify'a bağlayın ve deploy edin.
2. Netlify dashboard → **Site settings → Identity** → "Enable Identity".
3. Identity → **Registration** → "Invite only" (önerilir).
4. Identity → **Services → Git Gateway** → "Enable Git Gateway".
5. Kendinize Identity üzerinden bir davet gönderin, hesabınızı aktifleştirin.
6. `https://siteniz.netlify.app/admin/` adresine gidip giriş yapın.

Giriş yaptıktan sonra tüm koleksiyonlar (Site Ayarları, Hakkımda, Kategoriler, Yolculuk, Yetenekler, Projeler, Sertifikalar & Etkinlikler, Öne Çıkanlar) panelden düzenlenebilir. Kaydettiğiniz her değişiklik `main` branch'ine bir commit olarak düşer ve Netlify otomatik olarak yeniden build alır. Her koleksiyonun kayıt önizlemesi (sağdaki panel), sitede göründüğü haliyle aynı tasarımda gösterilir.

### Kategoriler (proje/sertifika-etkinlik/yetenek etiketleme)

`/admin` → **Kategoriler** → yeni bir kayıt oluşturup isim, renk (renk seçici) ve bir emoji sembol girin. Projeler, Sertifikalar & Etkinlikler ve Yetenekler formlarındaki "Kategori" alanı bu listeden arama yaparak seçim yapmanızı sağlar — filtre etiketleri ve rozetler otomatik olarak burada tanımladığınız renk/sembolle görünür. Bir kategoriyi silmek veya adını değiştirmek isterseniz buradan yapın; **not:** bir kategorinin adını değiştirmek, o kategoriyi daha önce seçmiş olan projelerde/kayıtlarda otomatik güncellenmez (Decap CMS'in ilişki alanı anlık bir kopya kaydeder) — o kayıtları da elle güncellemeniz gerekir.

### Yeni bir proje eklemek

`/admin` → **Projeler** → "New Projeler" → başlık, açıklama, teknoloji etiketleri, kategori (listeden seç), GitHub/demo linkleri, görseller ve "Öne Çıkan mı?" (proje kartında rozet gösterir) alanlarını doldurup yayınlayın.

### Yeni bir sertifika/etkinlik eklemek

`/admin` → **Sertifikalar & Etkinlikler** → "New Sertifikalar & Etkinlikler" → Tür (Sertifika/Etkinlik), başlık, kurum, tarih, açıklama, kategori ve varsa link/görseller girin.

### Yeni bir yetenek eklemek

`/admin` → **Yetenekler** → "New Yetenekler" → isim ve kategori (listeden seç) girin.

### Ana sayfa kaydırıcısını (Öne Çıkanlar) yönetmek

`/admin` → **Öne Çıkanlar (Ana Sayfa Kaydırıcısı)** → "New Öne Çıkanlar (Ana Sayfa Kaydırıcısı)" → önce **Sıra Numarası** girin (kaydırıcıdaki gösterim sırası, küçük sayı önce gelir), sonra **Tür**'ü seçin:

- **Özel Paylaşım**: tamamen kendi başlık/açıklama/görsel/link'inizle bir kart oluşturun
- **Sosyal Medya Linki**: platform (Instagram/LinkedIn/YouTube/Facebook/X/Diğer) + başlık/açıklama/görsel/link girin
- **Mevcut Bir Proje**: "Proje Seç" alanından var olan bir projeyi seçin — başlık/açıklama/görsel/link otomatik o projeden çekilir
- **Mevcut Bir Sertifika/Etkinlik**: "Sertifika/Etkinlik Seç" alanından var olan bir kaydı seçin — bilgiler otomatik çekilir

Seçtiğiniz türe göre yalnızca ilgili alanları doldurmanız yeterli, diğerlerini boş bırakabilirsiniz.

## İletişim Formu (Formspree)

`components/ContactForm.tsx` içindeki `FORMSPREE_ENDPOINT` zaten sizin Formspree formunuza bağlı:

```ts
const FORMSPREE_ENDPOINT = "https://formspree.io/f/myyqbevr";
```

Formu değiştirmeniz gerekirse [formspree.io](https://formspree.io) üzerinden yeni bir form oluşturup ID'yi buraya güncelleyin.

## Netlify Deploy Ayarları

`netlify.toml` dosyası şu şekilde yapılandırılmıştır:

```toml
[build]
  command = "npm run build"
  publish = "out"
```

`@netlify/plugin-nextjs` **bilerek eklenmemiştir** — proje tamamen statik export olduğu için bu plugin'e gerek yoktur ve olası SSR/export çakışmalarını önler.

## Klasör Yapısı

```
app/                 # Sayfa, layout, metadata, sitemap/robots
components/          # UI bileşenleri
content/             # CMS tarafından yönetilen içerik (JSON/Markdown)
lib/                 # İçerik okuma yardımcıları, hook'lar
types/               # TypeScript içerik tipleri
public/admin/        # Decap CMS paneli (index.html + config.yml)
```

## Kod Kalitesi

```bash
npm run lint
```

ESLint (Next.js kuralları) ile birlikte gelir.
