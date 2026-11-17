# DESIGN.md - دليل التصميم والهوية البصرية والممنوعات

هذا الملف يحدد المعايير البصرية المعتمدة لموقع Etezaz Alhaidari الشخصي (Junior Laravel Backend Developer).

---

## 1. الهوية وفلسفة التصميم (Design Philosophy)
- **الطابع الهندسي والتقني:** تصميم هادئ، رصين، وعالي الاحترافية يعكس الدقة المطلوبة في هندسة وتطوير الأنظمة الخلفية (Backend Engineering).
- **التصميم المتجاوب (Mobile-First):** يبدأ التصميم من شاشات الجوال ويتوسع بسلاسة نحو الشاشات المتوسطة والكبيرة.

---

## 2. لوحة الألوان المعتمدة (Color Palette)
تُعرّف في `:root` كمتغيرات CSS:
- **الخلفيات:**
  - `--bg-primary: #0b1120;` (كحلي ليلي داكن جداً ومريح للعين)
  - `--bg-surface: #111c35;` (خلفية البطاقات والعناصر المرفوعة)
  - `--bg-surface-hover: #192746;` (تفاعل التمرير)
  - `--bg-badge: rgba(244, 63, 94, 0.12);`
- **النصوص والتباين (WCAG AA/AAA):**
  - `--text-primary: #f8fafc;` (أبيض ناصع عالي التباين للنصوص والعناوين الرئيسية)
  - `--text-secondary: #94a3b8;` (رمادي هادئ للفقرات والنصوص التوضيحية)
  - `--text-muted: #64748b;` (رمادي خافت للتواريخ وعناصر الـ Placeholder)
- **الألوان الأساسية والتمييز (Accent Colors):**
  - `--color-primary: #f43f5e;` (قرمزي تقني مستوحى من هوية Laravel)
  - `--color-primary-hover: #e11d48;`
  - `--color-accent: #38bdf8;` (سماوي هادئ لروابط الكود والشارات التقنية)
  - `--color-accent-subtle: rgba(56, 189, 248, 0.1);`
- **الحدود والفواصل:**
  - `--border-color: #1e293b;` (حدود رفيعة جداً 1px تفصل العناصر بدقة)
  - `--border-color-hover: #334155;`
  - `--border-focus: #f43f5e;`

---

## 3. الخطوط والطباعة (Typography)
- **خط اللغة العربية:**
  `--font-family-ar: 'IBM Plex Sans Arabic', 'Cairo', system-ui, -apple-system, sans-serif;`
- **خط اللغة الإنجليزية:**
  `--font-family-en: 'Inter', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;`
- **خط الأكواد والبيانات التقنية:**
  `--font-family-mono: 'JetBrains Mono', 'Fira Code', ui-monospace, monospace;`

---

## 4. مقياس أحجام النصوص المسموحة فقط (Allowed Type Scale)
يُمنع استخدام أي حجم خط خارج هذا المقياس:
- `--font-xs: 0.75rem;` (12px) - للشارات والوسوم الصغيرة والملاحظات الدقيقة
- `--font-sm: 0.875rem;` (14px) - لروابط التنقل والنصوص الفرعية
- `--font-base: 1rem;` (16px) - للنصوص الأساسية وفقرات المحتوى
- `--font-lg: 1.125rem;` (18px) - للمقدمات والنصوص البارزة
- `--font-xl: 1.25rem;` (20px) - لعناوين البطاقات
- `--font-2xl: 1.5rem;` (24px) - لعناوين الأقسام الفرعية
- `--font-3xl: 1.875rem;` (30px) - لعناوين الأقسام الرئيسية
- `--font-4xl: 2.25rem;` (36px) - لعنوان الـ Hero الرئيسي في الجوال
- `--font-5xl: 3rem;` (48px) - لعنوان الـ Hero الرئيسي على الشاشات الكبيرة

---

## 5. الأيقونات (Lucide Icons Guidelines)
- استخدام أيقونات Lucide بصيغة SVG مضمّنة (Inline SVG) داخل ملف الـ HTML مباشرة.
- الحفاظ على سمك موحد لكافة الأيقونات: `stroke-width="2"`.
- ضبط الأبعاد القياسية: `width="18" height="18"` أو `width="20" height="20"`.
- ملء فارغ وتحديد ديناميكي: `fill="none"` و `stroke="currentColor"`.
- يُمنع تماماً ربط أي مكتبة خطوط أو سكربتات أيقونات خارجية.

---

## 6. قواعد الاتجاهية واللغتين (RTL & LTR)
- الاعتماد التام على الخصائص المنطقية في CSS (CSS Logical Properties):
  - الهوامش والحواشي: `margin-inline`, `margin-block`, `padding-inline`, `padding-block`
  - التموضع: `inset-inline`, `inset-block`
  - المحاذاة: `text-align: start;` / `text-align: end;`
  - الحدود: `border-inline-start`, `border-inline-end`
- يُمنع تكرار أو ازدواج كود الـ CSS للغتين.

---

## 7. الممنوعات الصارمة (Strict Prohibitions)
1. **يُمنع وضع أي ظل (box-shadow) على الهيدر الثابت:** الاعتماد حصراً على حد سفلي رفيع (`border-bottom: 1px solid var(--border-color)`).
2. **يُمنع استخدام أي مكتبات أو أطر عمل:** لا Bootstrap، لا Tailwind، لا React، لا Vue، لا jQuery، لا مكتبات خارجية للأيقونات. الموقع يعتمد على Vanilla HTML/CSS/JS فقط.
3. **يُمنع استخدام أحجام نصوص عشوائية:** الالتزام حصراً بمتغيرات مقياس النصوص (`--font-xs` حتى `--font-5xl`).
4. **يُمنع استخدام خصائص الاتجاه القديمة المتعارضة مع Logical Properties:** تجنب استخدام `left` و`right` و`float` عند التعامل مع محاذاة عناصر متأثرة باتجاه اللغة.
5. **يُمنع اختلاق أو افتراض بيانات شخصية غير مزودة:** استخدام صيغة `[placeholder]` لأي معلومة ناقصة.

