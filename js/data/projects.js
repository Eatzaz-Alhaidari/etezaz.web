/**
 * projects.js - مصفوفة بيانات المشاريع
 * Etezaz Alhaidari Portfolio - Junior Laravel Backend Developer
 */

export const projects = [
  {
    id: "sakhr",
    isFeatured: true,
    isDemo: false,
    badgeType: "graduation",
    badge: {
      ar: "مشروع تخرج جماعي",
      en: "Team Graduation Project"
    },
    title: {
      ar: "منصة صخر للتجارة الإلكترونية (Sakhr)",
      en: "Sakhr Multi-Merchant E-Commerce Platform"
    },
    role: {
      ar: "مطورة الأنظمة الخلفية (Backend) ولوحات تحكم التاجر والمدير • عمل فريق من 3 مطورين",
      en: "Backend Developer & Merchant/Admin Dashboards • Team of 3 Developers"
    },
    problemSolution: {
      ar: "المشكلة: إدارة بيئة تجارة إلكترونية متعددة التجار تتطلب مزامنة فورية، وتكاملاً مالياً آمناً لمنع تكرار المعاملات، واستيراد كميات هائلة من المنتجات بدقة.\nالحل: تصميم بنية Laravel متينة بأكثر من 30 جدولاً و45 واجهة برمجية مؤمنة بـ Sanctum، معالجة مالية Idempotent مع سجل تدقيق، ومزامنة لحظية عبر WebSockets وRedis.",
      en: "Problem: Operating a multi-vendor ecosystem requires real-time sync, idempotent transaction processing, and error-tolerant bulk catalog imports.\nSolution: Architected a resilient Laravel backend with 30+ relational tables, 45+ Sanctum-secured APIs, idempotent webhook processing, and real-time WebSocket sync."
    },
    highlights: {
      ar: [
        "بناء أكثر من 30 جدولاً علائقياً مُحسّناً ومفهرساً للعمليات التجارية المعقدة",
        "تطوير أكثر من 45 REST API مؤمّنة وموثّقة باستخدام Laravel Sanctum",
        "تكامل متقدم مع نظام محاسبي ومحفظة إلكترونية عبر APIs وWebhooks مع معالجة Idempotent وسجل تدقيق كامل (Audit Trail)",
        "مزامنة لحظية للطلبات وتحديث حالتها مع تطبيق Flutter باستخدام WebSockets وRedis وQueues",
        "استيراد دفعات المنتجات الكبيرة من ملفات Excel مع فحص صارم وتقرير أخطاء تفصيلي لكل صف",
        "كتابة اختبارات آلية للتحقق من تكامل العمليات، ونشر الإنتاج على خادم VPS باستخدام Nginx وشهادة SSL"
      ],
      en: [
        "Architected 30+ optimized relational database tables for complex merchant operations",
        "Engineered 45+ RESTful APIs secured with Laravel Sanctum and request validation",
        "E-wallet & accounting integration via APIs/Webhooks featuring idempotent processing and tamper-proof audit trails",
        "Real-time order synchronization with Flutter mobile app utilizing WebSockets, Redis, and asynchronous Queues",
        "Bulk Excel product importer with row-by-row validation and comprehensive error reporting",
        "Covered by automated tests and deployed to a production Linux VPS with Nginx and SSL"
      ]
    },
    tags: [
      "Laravel",
      "PHP",
      "MySQL",
      "REST APIs",
      "Sanctum",
      "WebSockets",
      "Redis",
      "Queues",
      "Excel Import",
      "Nginx",
      "VPS"
    ],
    liveUrl: "https://sakhr.etezaz.com",
    githubUrl: "https://github.com/Eatzaz-Alhaidari",
    image: "assets/images/sakhr-preview.jpg",
    imageAlt: {
      ar: "لوحة تحكم منصة صخر متعددة التجار - Super Admin",
      en: "Sakhr multi-merchant platform Super Admin dashboard preview"
    }
  },
  {
    id: "sufra",
    isFeatured: false,
    isDemo: false,
    title: {
      ar: "منصة سُفرة لتوصيل الطلبات (Sufra)",
      en: "Sufra - Food Delivery Platform"
    },
    role: {
      ar: "تطوير كامل للنظام الخلفي، هندسة البيانات، وبناء واجهات Livewire",
      en: "Full Backend Architecture, Database Engineering & Livewire UI"
    },
    problemSolution: {
      ar: "المشكلة: ربط ثلاثة أطراف (عميل، مطعم، مدير) وتفادي تداخل الصلاحيات وتعارض أسعار وحالات الطلبات.\nالحل: بنية Laravel بصلاحيات وسياسات (Policies) تعزل بيانات كل مطعم، وحفظ سعر الصنف وقت الطلب داخل Transaction، وقاعدة انتقال تحدد الحالات المسموحة لكل طلب.",
      en: "Problem: Coordinating three distinct roles (Customer, Restaurant, Admin) while preventing unauthorized access and order state conflicts.\nSolution: Robust Laravel architecture with strict Policies isolating tenant data, DB transactions locking item prices at order time, and a finite state transition engine."
    },
    highlights: {
      ar: [
        "ثلاثة أدوار (عميل، مطعم، مدير) بصلاحيات وسياسات تعزل البيانات",
        "سلة لواحد مع الإضافات والملاحظات، وحساب الرسوم والإجمالي",
        "حفظ اسم وسعر كل صنف وقت الطلب داخل DB Transaction",
        "حالات طلب بقاعدة انتقال تمنع القفز أو الرجوع، مع سجل لكل تغيير",
        "تتبع الطلب عند العميل وتحديث تلقائي لطلبات المطعم بـ Livewire Polling",
        "كوبونات وتقييمات، ولوحة مدير بالإحصائيات وعمولة المنصة",
        "اختبارات آلية للمسارات الحرجة"
      ],
      en: [
        "Three distinct roles (Customer, Restaurant, Admin) with strict data-isolation policies",
        "Dynamic cart with item addons, notes, fee calculation, and total computation",
        "Snapshot of item name and price at checkout time encapsulated within DB Transactions",
        "Finite order state machine prohibiting skips or backtracking, with full audit trail",
        "Real-time order tracking for customers and auto-updating restaurant orders via Livewire Polling",
        "Discount coupons, verified ratings, and comprehensive admin dashboard with platform commissions",
        "Automated Feature and Unit tests covering critical user flows and transitions"
      ]
    },
    tags: [
      "Laravel",
      "Livewire",
      "MySQL",
      "PHP",
      "Policies",
      "Feature Tests"
    ],
    liveUrl: "https://food-delivery.etezaz.com",
    githubUrl: "https://github.com/Eatzaz-Alhaidari",
    image: "assets/images/sufra-preview.jpg",
    imageAlt: {
      ar: "واجهة منصة سُفرة لتوصيل الطلبات وتصنيفات المطابخ",
      en: "Sufra food delivery platform landing page and restaurant categories"
    }
  },
  {
    id: "speed-center",
    isFeatured: false,
    isDemo: false,
    title: {
      ar: "موقع مركز السرعة لخدمات السيارات (Speed Center)",
      en: "Speed Center - Automotive Services Landing Page"
    },
    role: {
      ar: "تحديد فكرة الصفحة وأقسامها وتصميمها ثم مراجعتها ونشرها",
      en: "Concept Formulation, Section Architecture, UI Design, Code Review & Deployment"
    },
    problemSolution: {
      ar: "المشكلة: مراكز الخدمات التي تجمع الميكانيك والغسيل تحتاج صفحة واحدة تشرح خدماتها وأسعارها، وتسهّل على صاحب السيارة الحجز من جواله بدون تعقيد.\nالحل: صفحة هبوط عربية بالكامل بتصميم يبدأ من الجوال، تعرض الخدمات في قسمين وباقات مجمعة، وتحوّل الحجز إلى رسالة واتساب جاهزة تحتوي بيانات العميل وخدمته.",
      en: "Problem: Multi-service auto care centers combining mechanics and detailing require a unified landing page explaining their services and pricing while streamlining mobile bookings without friction.\nSolution: A mobile-first Arabic RTL landing page presenting distinct service categories and bundled packages, directly converting bookings into pre-filled WhatsApp messages with customer details."
    },
    highlights: {
      ar: [
        "تصميم عربي RTL يبدأ من الجوال ويتجاوب مع كل الشاشات",
        "خدمات الميكانيك والغسيل في قسمين واضحين مع باقات مجمعة",
        "نافذة حجز تفاعلية: العميل يحدد السيارة والخدمة، ثم تُنشأ رسالة واتساب منسقة تلقائياً",
        "زر واتساب عائم يبقى ظاهراً أثناء التمرير",
        "أقسام: لماذا نحن، آراء العملاء، الموقع، وساعات العمل",
        "المشروع يعمل بملفات ثابتة (HTML وCSS وJavaScript)"
      ],
      en: [
        "Arabic RTL-first responsive design engineered for seamless experience across all viewports",
        "Clear segmentation between mechanical repairs and luxury detailing with combo packages",
        "Interactive booking modal: customer selects vehicle and service to generate a formatted WhatsApp message",
        "Floating quick-action WhatsApp button persistent across page scroll",
        "Dedicated sections: Why Us, Verified testimonials, Location map, and Operating hours",
        "High-performance static architecture built with pure HTML5, CSS3, and vanilla JavaScript"
      ]
    },
    tags: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "RTL",
      "Responsive",
      "WhatsApp API"
    ],
    liveUrl: "https://speedcenter.etezaz.com",
    githubUrl: "https://github.com/Eatzaz-Alhaidari",
    image: "assets/images/speed-center-preview.jpg",
    imageAlt: {
      ar: "واجهة صفحة هبوط مركز السرعة لخدمات الميكانيك والغسيل الفاخر",
      en: "Speed Center automotive mechanics and luxury detailing landing page"
    }
  },
  {
    id: "clinic",
    isFeatured: false,
    isDemo: false,
    title: {
      ar: "منصة عيادة دار العلوم لجراحات الفم والأسنان (Dar Al-Uloom Clinic)",
      en: "Dar Al-Uloom Oral & Dental Surgery Clinic Platform"
    },
    role: {
      ar: "تطوير وبناء النظام بالكامل (الواجهات الأمامية والخلفية ولوحة التحكم)",
      en: "Full-Stack Development (Frontend, Backend & Admin Dashboard)"
    },
    problemSolution: {
      ar: "المشكلة: صعوبة إدارة تدفق حجوزات المرضى عبر الفروع الطبية المتعددة، وتشتت قنوات التواصل وتأكيد المواعيد.\nالحل: نظام ويب تفاعلي متكامل لإدارة العيادات متعددة الفروع، يتيح استعراض التخصصات والأطباء، حجز المواعيد إلكترونياً باختيار الفرع الأقرب، والربط المباشر مع واتساب والاستقبال.",
      en: "Problem: Friction in managing patient booking workflows across multi-city clinics, fragmented communication, and delayed appointment confirmation.\nSolution: Comprehensive interactive web platform for multi-branch clinic management, enabling patients to explore medical specialties, book branch-specific appointments, and connect directly via WhatsApp and receptionist workflows."
    },
    highlights: {
      ar: [
        "نظام حجز مواعيد ذكي باختيار الفرع الأقرب (الرياض، جدة، الطائف) وتحديد الخدمة الطبية المطلوبة وإرسالها للاستقبال",
        "ربط وتأكيد فوري عبر WhatsApp API مع روابط محادثة مخصصة ومستقلة لكل فرع طبي",
        "لوحة تحكم إدارية متكاملة (Admin Dashboard) لإدارة الفروع، بيانات الأطباء، الخدمات، ومتابعة سجلات الحجوزات",
        "دعم كامل لتعدد اللغات (العربية والإنجليزية) مع التوافق التام لاتجاهات العرض (RTL / LTR)",
        "معمارية متعددة الفروع (Multi-branch) تعرض العناوين الجغرافية وأرقام الاتصال والواتساب لكل فرع باستقلالية",
        "تصميم تجربة مستخدم طبية متخصصة (UI/UX) تبرز التخصصات الدقيقة والتعقيم لتعزيز موثوقية المريض"
      ],
      en: [
        "Smart booking workflow allowing patients to select their nearest branch (Riyadh, Jeddah, Taif) and desired clinical service",
        "Instant WhatsApp API integration with automated direct communication channels dedicated to each clinic branch",
        "Full-featured Admin Dashboard for managing branches, doctor rosters, clinical services, and incoming appointments",
        "Bilingual multi-language support (Arabic & English) with seamless bidirectional RTL/LTR layout switching",
        "Multi-branch system architecture detailing independent addresses, unified hotlines, and branch WhatsApp numbers",
        "Specialized medical UI/UX highlighting advanced dental specialties and surgical sterilization standards"
      ]
    },
    tags: [
      "Laravel",
      "PHP",
      "MySQL",
      "JavaScript",
      "RTL / LTR",
      "WhatsApp API",
      "Admin Dashboard"
    ],
    liveUrl: "https://clinic.etezaz.com",
    githubUrl: "https://github.com/Eatzaz-Alhaidari",
    image: "assets/images/clinic-preview.jpg",
    imageAlt: {
      ar: "واجهة منصة عيادة دار العلوم لجراحات الفم والأسنان وتفاصيل الفروع",
      en: "Dar Al-Uloom Dental Clinic Platform interface and multi-branch overview"
    }
  }
];
