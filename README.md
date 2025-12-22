## الهدف

هذا الريبو يحتوي الآن على **نموذج أولي (Prototype)** لتطبيق ينظم مشروع **Wasilaah**:

- **Admin Dashboard**: إدارة كل شيء (الأيام/الشيتات، المندوبين، الطلبات)
- **Courier Dashboard**: لكل مندوب (adel / hany / omar) شيت يومي، وعند الضغط يفتح طلبات اليوم
- **Order Proof**: داخل الطلب يتم التقاط **GPS location + صورة تسليم بالكاميرا + (صورة هوية أو توقيع)** ثم تعليم الطلب **Done**

التطبيق موجود هنا: `apps/wasilaah-web`.

## كيف تنظم المشروع (Production-ready)

أفضل تنظيم عملي لمشروع زي ده يكون **Monorepo**:

- **`apps/admin-web/`**: لوحة الإدارة (Web)
- **`apps/courier-app/`**: تطبيق المندوب (PWA أو Mobile)
- **`services/api/`**: Backend (Auth + Orders + Proof + Tracking)
- **`packages/shared/`**: Types مشتركة + Validators + Utils

### الموديولات الأساسية (Core Modules)

- **Auth & Roles**
  - أدوار: `admin`, `courier`
  - صلاحيات واضحة (RBAC)
- **Day Sheets**
  - يوم (date) مرتبط بمجموعة مندوبين
  - كل مندوب يرى شيت الأيام الخاصة به
- **Orders**
  - order مرتبط بيوم + مندوب + بيانات العميل/العنوان
  - حالات: `pending`, `done` (ويمكن إضافة `failed`, `returned` لاحقًا)
- **Proof of Delivery (POD)**
  - GPS (lat/lng/accuracy/time)
  - صور (delivery photo / ID photo)
  - توقيع (signature)
  - حفظ كل شيء كسجلات مرتبطة بالطلب (مع timestamps)

### قاعدة البيانات (اقتراح)

- جداول: `users`, `day_sheets`, `orders`, `order_proofs`, `tracking_points`
- تخزين الصور: S3/Cloud Storage + حفظ الروابط بالـ DB

### التتبع على الخريطة (Future)

لتنفيذ "خريطة لكل المندوبين وتتبع المسار":

- المندوب يرسل **نقاط موقع** كل X ثواني (مع throttling + battery friendly)
- Backend يستقبل ويخزن `tracking_points`
- Admin web تعرض:
  - مواقع المندوبين Live
  - Route اليوم (Polyline)
  - آخر تحديث + حالة GPS

## تشغيل النموذج الأولي

```bash
cd apps/wasilaah-web
npm install
npm run dev
```

