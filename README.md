# موقع Etezaz Alhaidari الشخصي (Portfolio)
> موقع شخصي تقني ثابت عالي الأداء، ثنائي اللغة (العربية والإنجليزية)، مطوّر بتقنيات الويب الأصيلة وبدون أي إطار عمل أو قاعدة بيانات.

---

## 1. فكرة المشروع (Project Concept)
معرض أعمال رقمي احترافي مصمم خصيصاً لـ **Etezaz Alhaidari** بصفتها **Junior Laravel Backend Developer** وخريجة تقنية معلومات لعام 2026. يركز الموقع على إبراز المهارات المعمارية للأنظمة الخلفية، وتصميم قواعد البيانات العلائقية، وهندسة واجهات الـ RESTful APIs، مع توثيق لمشاريع تخرج وأنظمة تجارية حقيقية وورقة بحثية منشورة في أمان المحافظ الرقمية.

---

## 2. الميزات الرئيسية (Key Highlights)
- **ثنائي اللغة بالكامل (العربية والإنجليزية):** نظام ترجمة فوري يعتمد على قواميس `i18n.js` مع دعم التبديل السلس للاتجاهين (RTL/LTR) والخط وعنوان الصفحة ووسوم الـ SEO.
- **حفظ تفضيل الزائر:** تخزين اللغة المختارة في `localStorage` بأمان داخل كتل `try/catch`، مع دعم معلمة الرابط `?lang=en` أو `?lang=ar`.
- **هيكل دلالي نظيف (Semantic HTML5):** استخدام وسوم دلالية قياسية تعزز إتاحة الوصول ومحركات البحث.
- **تنسيق عصري دون ازدواجية (CSS Logical Properties):** استخدام الخصائص المنطقية للاتجاهات لتفادي تكرار أكواد الـ CSS للغتين.
- **الالتزام الكامل بدليل التصميم والممنوعات (DESIGN.md):**
  - هيدر ثابت بدون أي ظل (بحد سفلي رفيع 1px فقط).
  - ألوان مقننة ومحكومة بمتغيرات `:root`.
  - مقياس خطوط صارم وموحد.
  - عدم استخدام أي أطر عمل أو مكتبات خارجية.
- **أيقونات Lucide كـ SVG مضمنة (Inline):** سمك موحد `stroke-width="2"` وسرعة تحميل فائقة دون طلبات شبكة إضافية.
- **قائمة جوال متجاوبة (Hamburger):** تعمل بسلاسة في كلا الاتجاهين وتغلق تلقائياً عند اختيار أي رابط أو النقر بالخارج أو بمفتاح `Esc`.
- **أداء وإتاحة وصول فائقة (a11y & Performance):**
  - دعم كامل لـ `prefers-reduced-motion`.
  - وضوح حالات التركيز `:focus-visible` للتنقل عبر لوحة المفاتيح.
  - رابط تخطي سريع للمحتوى `skip-link`.
  - تحميل كسول للصور `loading="lazy"`.
- **جاهزية كاملة لمحركات البحث (SEO):** وسوم Open Graph وTwitter Cards وملفا `robots.txt` و`sitemap.xml` للنطاق `https://etezaz.com`.

---

## 3. التقنيات المعتمدة (Tech Stack)
- **HTML5:** بنية دلالية مدعمة بسمات الوصول (ARIA).
- **CSS3:** خصائص منطقية (Logical Properties)، متغيرات `:root`، وتصميم يبدأ من الجوال أولاً (Mobile-First).
- **JavaScript (Vanilla ES6 Modules):** وحدات معيارية نقية بدون مكتبات خارجية.
- **Lucide Icons:** متجهات SVG مدمجة.
- **Google Fonts:** خط `IBM Plex Sans Arabic` للعربية، وخط `Inter` للإنجليزية، و`JetBrains Mono` للبيانات التقنية.

---

## 4. بنية المجلدات والملفات (Project Structure)
```
webEatezaz/
├── assets/
│   └── images/
│       ├── favicon.svg             # أيقونة الموقع البنفسجية
│       ├── sakhr-preview.svg       # رسم توضيحي لمعمارية منصة صخر
│       ├── sufra-preview.svg       # رسم توضيحي لآلة حالات منصة سفرة
│       └── speed-center-preview.svg# رسم توضيحي لصفحة مركز السرعة
├── css/
│   └── style.css                   # ورقة الأنماط الشاملة والمتغيرات والتجاوب
├── js/
│   ├── data/
│   │   └── projects.js             # مصفوفة بيانات المشاريع والتفاصيل المعمارية
│   ├── i18n.js                     # محرك الترجمة والقواميس وإدارة localStorage
│   └── main.js                     # منطق التفاعل، توليد البطاقات، وقائمة الجوال
├── index.html                      # صفحة الموقع الرئيسية
├── robots.txt                      # ملف توجيه عناكب محركات البحث
├── sitemap.xml                     # خريطة الموقع لمحركات البحث
├── DESIGN.md                       # دليل التصميم والهوية والممنوعات
├── PROJECT.md                      # مرجع قواعد العمل والذاكرة وخارطة الطريق
└── README.md                       # دليل المشروع والتوثيق والنشر
```

---

## 5. دليل النشر على خادم VPS خلف Nginx كملفات ثابتة

لإطلاق الموقع في بيئة الإنتاج على خادم VPS (مثل Hostinger, DigitalOcean, Hetzner, Linode) يعمل بنظام Ubuntu خلف خادم الويب Nginx، اتبع الخطوات التالية:

### الخطوة 1: تثبيت خادم Nginx وتحديث الحزم
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install nginx git ufw -y
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw enable
```

### الخطوة 2: إنشاء مجلد الموقع ورفع الملفات
قم بإنشاء مسار الموقع الافتراضي:
```bash
sudo mkdir -p /var/www/etezaz.com/html
```

انسخ أو ارفع ملفات هذا المشروع إلى المسار `/var/www/etezaz.com/html/` (باستخدام Git أو SCP أو SFTP).

اضبط أذونات وصلاحيات الملفات ليتمكن خادم Nginx من قراءتها بأمان:
```bash
sudo chown -R www-data:www-data /var/www/etezaz.com/html
sudo find /var/www/etezaz.com/html -type d -exec chmod 755 {} \;
sudo find /var/www/etezaz.com/html -type f -exec chmod 644 {} \;
```

---

### الخطوة 3: إعداد ملف تكوين Nginx المخصص
أنشئ ملف إعداد الموقع الجديد:
```bash
sudo nano /etc/nginx/sites-available/etezaz.com
```

ضع الإعدادات المحسّنة التالية للملفات الثابتة والأمان وضغط البيانات:
```nginx
server {
    listen 80;
    listen [::]:80;
    server_name etezaz.com www.etezaz.com;

    root /var/www/etezaz.com/html;
    index index.html;

    # الأمان: ترويسات الحماية المتقدمة
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;

    # ضغط البيانات لتسريع التصفح (Gzip Compression)
    gzip on;
    gzip_vary on;
    gzip_proxied any;
    gzip_comp_level 6;
    gzip_types text/plain text/css text/xml application/json application/javascript application/xml+rss application/atom+xml image/svg+xml;

    # توجيه الطلبات للملفات الثابتة
    location / {
        try_files $uri $uri/ /index.html;
    }

    # التخزين المؤقت للأصول والخطوط والصور لتسريع التحميل
    location ~* \.(svg|png|jpg|jpeg|gif|ico|webp|woff|woff2|ttf)$ {
        expires 6M;
        access_log off;
        add_header Cache-Control "public, max-age=15552000, immutable";
    }

    # التخزين المؤقت لملفات CSS و JS
    location ~* \.(css|js)$ {
        expires 7d;
        access_log off;
        add_header Cache-Control "public, max-age=604800";
    }

    # حظر الوصول للملفات المخفية
    location ~ /\. {
        deny all;
        access_log off;
        log_not_found off;
    }
}
```

---

### الخطوة 4: تفعيل الموقع وفحص الإعدادات
قم بعمل رابط رمزي في مجلد المواقع المفعلة:
```bash
sudo ln -s /etc/nginx/sites-available/etezaz.com /etc/nginx/sites-enabled/
```

تأكد من سلامة ملف التكوين وخلوه من أي أخطاء صياغية:
```bash
sudo nginx -t
```
إذا ظهر `syntax is ok` و `test is successful`، أعد تشغيل Nginx:
```bash
sudo systemctl reload nginx
```

---

### الخطوة 5: تثبيت شهادة SSL مجانية وتجديدها تلقائياً (Certbot)
استخدم Certbot للحصول على شهادة SSL مجانية وتفعيل بروتوكول HTTPS بأمان:
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d etezaz.com -d www.etezaz.com
```
اختر إعادة التوجيه التلقائي لكافة طلبات HTTP إلى HTTPS.

للتحقق من صلاحية التجديد التلقائي للشهادة:
```bash
sudo certbot renew --dry-run
```

مبروك! موقعك الآن يعمل بأقصى سرعة وأعلى درجات الأمان على رابط `https://etezaz.com`.

---

## 6. جدول استبدال البيانات البديلة (Placeholders)
لإكمال تخصيص الموقع بالبيانات الواقعية، راجع الملفات واستبدل النصوص البديلة الموضحة في تقرير المراجعة.
