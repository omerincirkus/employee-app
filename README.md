# Employee App (Lit 3 + Redux Toolkit)

Lit tabanlı, Redux Toolkit (RTK) ile durum yönetimi yapılan çalışan yönetimi SPA’sı.  
Tablo/liste görünümleri, arama, sayfalama, ekle–düzenle–sil, i18n (TR/EN) ve localStorage kalıcılığı içerir. Görsel stil ING turuncu temasına uygundur.

---

## Özellikler

- 🔎 **Arama**: Ad/Soyad/E-posta/Telefon alanlarında canlı filtreleme
- 📄 **Görünümler**: Tablo ↔ Liste (kartlar, 2 sütun)
- ➕ **Kayıt İşlemleri**: Ekle / Düzenle / Sil (onay modalları)
- ✅ **Doğrulama**: Zorunlu alanlar, e-posta formatı, benzersiz e-posta, tarih ilişkisi
- 🌐 **i18n**: TR/EN (bayrak ile anlık değişim; tüm sayfalara yansır)

---

## Teknolojiler

- [Lit 3](https://lit.dev/) — Web Components
- [Redux Toolkit](https://redux-toolkit.js.org/) — Global durum yönetimi
- [@vaadin/router](https://vaadin.com/router) — İstemci tarafı yönlendirme
- [@web/dev-server](https://modern-web.dev/docs/dev-server/overview/) — Geliştirme sunucusu
- (Opsiyonel) [web-test-runner](https://modern-web.dev/docs/test-runner/overview/) — Tarayıcı tabanlı test

---

## Gereksinimler

- **Node.js 18+** (önerilir)
- npm

---

## Kurulum & Çalıştırma

```bash
npm install
npm start
# http://localhost:8000


NPM Script’leri

{
  "scripts": {
    "start": "wds --app-index index.html --open --watch --node-resolve",
    "test": "web-test-runner --config web-test-runner.config.js --coverage"
  }
}

npm start → Geliştirme sunucusu
npm test → (Varsa) testleri çalıştırır

Proje Ağacı

.
├─ index.html
├─ package.json
└─ src/
   ├─ employee-app.js
   ├─ components/
   │  ├─ confirm-dialog.js
   │  └─ navigation.js
   ├─ i18n/
   │  └─ translation.js
   ├─ pages/
   │  ├─ employee-editor.js
   │  └─ staff-directory.js
   ├─ states/
   │  ├─ repo.js
   │  ├─ store.js
   │  └─ validators.js
   └─ styles/
      └─ main.css
