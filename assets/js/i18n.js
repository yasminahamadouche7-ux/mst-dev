/**
 * ===================================================================
 * MST DEV - MULTI-LANGUAGE TRANSLATION DICTIONARY (EN / AR / FR) v7.0
 * Includes: Cost Calculator, Testimonials, Tech Stack Matrix, Quick Chat
 * Primary Recipient Email: mustaphaotsmanetalba@gmail.com
 * ===================================================================
 */

const translations = {
  en: {
    // Nav
    nav_home: "Home",
    nav_projects: "Real Websites",
    nav_process: "How I Work",
    nav_pricing: "Packages",
    nav_order: "Order Website",
    nav_faq: "FAQ",
    nav_about: "About",
    nav_services: "Services",
    nav_contact: "Contact",
    nav_admin: "Orders Panel",
    nav_signin: "Sign In",
    nav_calc: "Cost Calculator",
    nav_reviews: "Reviews",

    // Hero
    status_badge: "Available for Client Projects & Custom Websites",
    hero_title_prefix: "Hi, I'm",
    hero_title_suffix: "Web Developer.",
    hero_desc: "I design and build ultra-fast, modern, responsive websites for businesses, restaurants, clinics, real estate, gyms, and e-commerce stores.",
    btn_order_now: "Order Your Website Now 🚀",
    btn_browse_live: "Browse Live Websites",

    // Stats
    stat_exp: "Years Experience",
    stat_deliv: "Websites Delivered",
    stat_sat: "Client Satisfaction",
    stat_speed: "Google Speed Score",

    // Process Steps
    proc_tag: "Workflow",
    proc_title: "How I Build Your Website",
    proc_sub: "A clear, transparent 4-step process from concept to a successful live launch.",
    proc_step1_title: "1. Strategy & Wireframe",
    proc_step1_desc: "We analyze your business goals, target audience, and structure page wireframes.",
    proc_step2_title: "2. Modern UI/UX Design",
    proc_step2_desc: "Crafting beautiful, pixel-perfect visuals with your preferred colors and mockups.",
    proc_step3_title: "3. Clean Code & Speed",
    proc_step3_desc: "Programming with clean HTML/CSS/JS/React, optimizing images and SEO.",
    proc_step4_title: "4. Launch & Support",
    proc_step4_desc: "Deploying to your domain, setting up forms, and providing ongoing maintenance.",

    // Projects Section
    sec_portfolio_tag: "Live Portfolio (9 Real Websites)",
    sec_portfolio_title: "Explore Real Client Websites",
    sec_portfolio_sub: "Click 'Open Full Website 🌐' to explore standalone websites built for real businesses.",
    btn_open_site: "Open Full Website 🌐",

    // Real projects
    p1_badge: "Restaurant & Dining",
    p1_title: "Le Gourmet Restaurant",
    p1_desc: "Luxury restaurant website with photo menu, prices, online table reservation, and food ordering.",

    p2_badge: "Gym & Health Club",
    p2_title: "Apex Fitness Club",
    p2_desc: "Modern gym club website with workout programs, trainer showcases, membership pricing cards, and free pass sign-up.",

    p3_badge: "Car Rental & Supercars",
    p3_title: "DriveLux Motors",
    p3_desc: "Exotic & luxury car rental portal with vehicle specs, price per day, and instant chauffeur booking.",

    p4_badge: "SaaS & Automation",
    p4_title: "CloudFlow SaaS Platform",
    p4_desc: "Modern workflow automation SaaS landing page with features breakdown and interactive pricing.",

    p5_badge: "Specialty Coffee & Bakery",
    p5_title: "Artisan Roast Roastery",
    p5_desc: "Coffee beans shop with flavor profiles, tasting notes, brewing guides, and coffee bag ordering.",

    p6_badge: "Digital Agency / B2B",
    p6_title: "Pulse Creative Agency",
    p6_desc: "Agency showcase with services, case studies, client reviews, and instant proposal request form.",

    p7_badge: "Real Estate / Luxury Villas",
    p7_title: "Horizon Luxury Homes",
    p7_desc: "Real estate platform with property search filter, villa photos, specifications, and private tour booking.",

    p8_badge: "Healthcare & Clinic",
    p8_title: "MediCare Health Clinic",
    p8_desc: "Medical & dental clinic website with doctor lists, departments, and instant appointment booking.",

    p9_badge: "E-Commerce & Fashion",
    p9_title: "Vogue Streetwear Boutique",
    p9_desc: "Modern online apparel store with product catalog, working slide-out cart, and instant checkout.",

    // Pricing Packages
    price_tag: "Super Low Prices / Best in Algeria",
    price_title: "Website Development Packages (DZD)",
    price_sub: "Super low, rock-bottom packages in Algerian Dinar (DZD). Accessible for every local shop, business & freelancer.",
    plan1_name: "Starter Showcase Site",
    plan1_price: "1,800 DZD (180,000 Centimes)",
    plan1_feat1: "Up to 5 Responsive Mobile-First Pages",
    plan1_feat2: "BaridiMob & WhatsApp Integration",
    plan1_feat3: "Contact Form to Email & WhatsApp",
    plan1_feat4: "Basic Google SEO & Map Indexing",
    plan1_feat5: "Superfast Delivery in 24-48 Hours",

    plan2_name: "Pro E-Commerce / Booking Store",
    plan2_price: "4,500 DZD (450,000 Centimes)",
    plan2_feat1: "Full Online Store or Booking System",
    plan2_feat2: "BaridiMob, Edahabia & Cart Integration",
    plan2_feat3: "Product / Menu Catalog Management",
    plan2_feat4: "Admin Dashboard & Real-time Orders",
    plan2_feat5: "Fast Delivery in 2-3 Days",

    plan3_name: "Custom Enterprise & SaaS Platform",
    plan3_price: "7,800 DZD+ (780,000 Centimes)",
    plan3_feat1: "Full-Stack Custom Web Application",
    plan3_feat2: "Database, REST API & BaridiMob Checkout",
    plan3_feat3: "Multi-language & Ultra-Fast Animations",
    plan3_feat4: "1 Year Free Maintenance & VIP 24/7 Support",
    plan3_feat5: "Custom Timeline & Dedicated Staging",

    btn_choose_plan: "Choose This Plan",

    // Interactive Cost Calculator
    calc_tag: "Instant Estimator",
    calc_title: "Interactive Website Cost Calculator (DZD)",
    calc_sub: "Customize your project specifications to get an instant ultra-low cost estimation in Algerian Dinar (DZD).",
    calc_lbl_pages: "Number of Pages:",
    calc_lbl_type: "Website Type & Complexity:",
    calc_lbl_addons: "Extra Features & Upgrades:",
    calc_addon_seo: "Advanced SEO & Google Indexing (+ 250 DZD)",
    calc_addon_speed: "Ultra-Fast Speed Optimization (+ 200 DZD)",
    calc_addon_lang: "Multi-Language System (+ 300 DZD)",
    calc_addon_express: "Express VIP 24h Delivery (+ 500 DZD)",
    calc_est_total: "Estimated Total Investment:",
    btn_apply_calc: "🚀 Apply Estimate & Order Website",

    // Reviews & Testimonials
    rev_tag: "Testimonials",
    rev_title: "What Clients Say",
    rev_sub: "Real feedback from business owners and founders who scaled with my websites.",

    // Tech Stack Matrix
    tech_tag: "Technologies",
    tech_title: "Modern Tech Stack Matrix",
    tech_sub: "I build robust, performant web applications using cutting-edge tools and frameworks.",

    // Order Section
    order_tag: "Custom Website Request",
    order_title: "Order Your Website",
    order_sub: "Fill in your requirements and upload an approximate design photo or mockup. Your request goes directly to Mustapha's inbox!",
    lbl_name: "Your Name / Business Name",
    lbl_email: "Your Email Address",
    lbl_phone: "Phone / WhatsApp Number",
    lbl_type: "Website Type",
    lbl_budget: "Estimated Budget",
    lbl_upload: "Upload Approximate Design / Reference Photo (Optional)",
    upload_hint: "Click here to upload an approximate design photo or mockup",
    upload_formats: "Supports PNG, JPG, JPEG, WebP",
    lbl_desc: "Project Description & Specific Features",
    placeholder_desc: "Describe the pages you need (e.g., Home, About, Menu, Cart, Booking form), colors you like, and your expected deadline...",
    btn_submit_order: "Submit Website Order to Mustapha 🚀",

    // FAQ Section
    faq_tag: "Questions & Answers",
    faq_title: "Frequently Asked Questions",
    faq_sub: "Everything you need to know before ordering your website.",
    q1: "How long does it take to deliver my website?",
    a1: "Most standard business websites and landing pages take 5 to 7 business days. Complex e-commerce stores and custom web apps take 10 to 14 days.",
    q2: "Can I provide my own design idea or approximate sketch?",
    a2: "Yes! You can attach any photo, sketch, or competitor website link in the order form above, and I will build it according to your exact visual taste.",
    q3: "Will my website work perfectly on mobile phones?",
    a3: "Absolutely. Every website is built with a 100% mobile-first approach, tested on smartphones, tablets, and large desktop screens.",
    q4: "How do we handle communication and revisions?",
    a4: "We communicate directly via WhatsApp, Email, or Google Meet with live preview staging links. You get unlimited design tweaks until you are 100% satisfied.",

    // About
    about_tag: "About Me",
    about_title: "About Mustapha (Mst)",
    about_sub: "Dedicated web developer delivering high-converting websites and clean architectures.",
    about_h3: "I help businesses create modern, high-impact web presences.",
    about_p1: "I am Mustapha, a Full-Stack Web Developer. I specialize in building blazing-fast, mobile-friendly websites that look great and convert visitors into clients.",
    about_p2: "From corporate business landing pages to interactive e-commerce boutiques and custom booking systems, I deliver turnkey web solutions tailored to your brand.",
    feat_fast: "Fast Load Speeds",
    feat_mobile: "100% Mobile Ready",
    feat_seo: "SEO Optimized",
    feat_clean: "Clean Code",

    // Services
    serv_tag: "Services",
    serv_title: "What I Can Do For You",
    serv_sub: "Professional web development services tailored to your exact business needs.",
    s1_title: "Business & Company Websites",
    s1_desc: "Custom websites for restaurants, clinics, real estate agencies, fitness clubs, and local businesses designed to attract clients.",
    s2_title: "E-Commerce Stores",
    s2_desc: "Full online stores with modern cart systems, product catalogs, discount coupons, and checkout systems.",
    s3_title: "Website Redesign & Speed",
    s3_desc: "Revamp your existing website into a modern, lightning-fast web experience optimized for Google and mobile devices.",

    // Contact
    contact_tag: "Contact",
    contact_title: "Let's Discuss Your Project",
    contact_sub: "Have questions or want a quick consultation? Reach out directly to Mustapha.",
    lbl_direct_email: "Direct Email",
    lbl_location: "Location & Availability",
    location_val: "Algeria • Open for Worldwide Remote Projects",
    btn_send_msg: "Send Direct Message to Mustapha",

    // Footer
    footer_text: "© 2026 Mustapha (Mst). Web Developer Portfolio •"
  },

  ar: {
    // Nav
    nav_home: "الرئيسية",
    nav_projects: "مواقع حقيقية",
    nav_process: "مراحل العمل",
    nav_pricing: "الباقات والأسعار",
    nav_order: "اطلب موقعك",
    nav_faq: "الأسئلة الشائعة",
    nav_about: "من أنا",
    nav_services: "الخدمات",
    nav_contact: "تواصل معي",
    nav_admin: "لوحة الطلبات",
    nav_signin: "تسجيل الدخول",
    nav_calc: "حاسبة التكلفة",
    nav_reviews: "تقييمات العملاء",

    // Hero
    status_badge: "متاح لاستقبال مشاريع العملاء وتطوير المواقع",
    hero_title_prefix: "مرحباً، أنا",
    hero_title_suffix: "مطور مواقع ويب محترف.",
    hero_desc: "أقوم بتصميم وبرمجة مواقع ويب حديثة وسريعة ومتجاوبة مع الهواتف للشركات، المطاعم، العيادات، العقارات، قاعات الرياضة، والمتاجر الإلكترونية.",
    btn_order_now: "اطلب موقعك الآن 🚀",
    btn_browse_live: "تصفح المواقع الحية",

    // Stats
    stat_exp: "سنوات خبرة",
    stat_deliv: "موقع تم تسليمه",
    stat_sat: "رضا العملاء",
    stat_speed: "سرعة الأداء في قوقل",

    // Process Steps
    proc_tag: "منهجية العمل",
    proc_title: "كيف أعمل على بناء موقعك",
    proc_sub: "خطوات واضحة ومنظمة من الفكرة وحتى إطلاق الموقع وتشغيله بنجاح.",
    proc_step1_title: "1. التخطيط وتحديد المتطلبات",
    proc_step1_desc: "ندرس أهداف مشروعك وجمهورك المستهدف ونحدد هيكل الصفحات والميزات المطلوبة.",
    proc_step2_title: "2. التصميم وتجربة المستخدم",
    proc_step2_desc: "تصميم واجهات عصرية جذابة وسهلة الاستخدام بالألوان والصور التي تناسب ذوقك.",
    proc_step3_title: "3. البرمجة والسرعة",
    proc_step3_desc: "كتابة كود نظيف وسريع، تهيئة الموقع لمحركات البحث (SEO)، وتوافقه 100% مع الهواتف.",
    proc_step4_title: "4. الإطلاق والدعم الفني",
    proc_step4_desc: "رفع الموقع على الدومين والسيرفر الخاص بك، فحص النماذج، وتقديم الدعم المستمر.",

    // Projects Section
    sec_portfolio_tag: "معرض الأعمال الحي (9 مواقع حقيقية)",
    sec_portfolio_title: "استكشف مواقع واقعية للعملاء",
    sec_portfolio_sub: "اضغط على 'فتح الموقع كاملاً 🌐' لتصفح مواقع متكاملة وشغالة تم بناؤها لمشاريع حقيقية.",
    btn_open_site: "فتح الموقع كاملاً 🌐",

    // Real projects
    p1_badge: "مطاعم ومأكولات",
    p1_title: "مطعم ومقهى Le Gourmet",
    p1_desc: "موقع راقي للمطاعم مع قائمة طعام مصورة، أسعار الوجبات، ونظام حجز طاولات تفاعلي أونلاين.",

    p2_badge: "رياضة ولياقة بدنية",
    p2_title: "نادي وجيم Apex Fitness",
    p2_desc: "موقع قاعة رياضة حديث مع برامج التدريب، بطاقات أسعار الاشتراكات، واستمارة تجربة مجانية 3 أيام.",

    p3_badge: "تأجير سيارات فخمة",
    p3_title: "وكالة DriveLux للسيارات",
    p3_desc: "موقع تأجير سيارات فارهة وسوبركارز مع الأسعار اليومية ومواصفات المحرك وحجز السائق.",

    p4_badge: "منصة سحابية وSaaS",
    p4_title: "منصة CloudFlow السحابية",
    p4_desc: "صفحة هبوط عصرية لمنصة أتمتة الأعمال مع استعراض الميزات وباقات الاشتراك الشهرية.",

    p5_badge: "قهوة مختصة ومخبوزات",
    p5_title: "محمصة Artisan Roast",
    p5_desc: "متجر حبوب القهوة مع إيحاءات النكهة، طرق التحضير، وطلب أكياس البن مباشرة.",

    p6_badge: "وكالة رقمية وتسويق",
    p6_title: "وكالة Pulse Digital",
    p6_desc: "معرض أعمال خدمات التسويق والهوية البصرية مع دراسات الحالة ونموذج طلب عرض سعر فوري.",

    p7_badge: "عقارات وفيلات راقية",
    p7_title: "مجموعة Horizon Luxury",
    p7_desc: "منصة عقارية متكاملة مع فلاتر البحث حسب الموقع والمساحة وحجز موعد جولة معاينة خاصة.",

    p8_badge: "عيادات ومراكز طبية",
    p8_title: "مركز MediCare الطبي",
    p8_desc: "موقع عيادة طبية مع تخصصات الأطباء وجداول المواعيد وحجز كشوفات المرضى أونلاين.",

    p9_badge: "متجر ملابس وأزياء",
    p9_title: "بوتيك Vogue للستريتوير",
    p9_desc: "متجر إلكتروني أنيق لعرض الأزياء مع سلة مشتريات جانبية سريعة ودفع فوري.",

    // Pricing Packages
    price_tag: "أسعار رمزية ومخفضة جداً 🇩🇿",
    price_title: "باقات تصميم وبرمجة المواقع (دج)",
    price_sub: "أسعار مخفضة جداً بالدينار الجزائري لتناسب جميع أصحاب المحلات، التجار، الحرفيين والشركات الناشئة.",
    plan1_name: "موقع تعريفي للشركات والمحلات",
    plan1_price: "1,800 دج (180 ألف)",
    plan1_feat1: "حتى 5 صفحات متجاوبة كلياً مع الهواتف",
    plan1_feat2: "ربط مباشر مع الواتساب وبريدي موب",
    plan1_feat3: "نموذج اتصال سريع واستقبال الطلبات",
    plan1_feat4: "تهيئة أساسية لمحركات البحث قوقل SEO",
    plan1_feat5: "التسليم السريع خلال 24 إلى 48 ساعة",

    plan2_name: "متجر إلكتروني / سيستم حجوزات ومطاعم",
    plan2_price: "4,500 دج (450 ألف)",
    plan2_feat1: "متجر إلكتروني أو نظام حجز متكامل",
    plan2_feat2: "ربط بريدي موب والدفع عند الاستلام وسلة الشراء",
    plan2_feat3: "كتالوج المنتجات وقوائم الطعام والصور",
    plan2_feat4: "لوحة تحكم لإدارة الطلبات والزبائن",
    plan2_feat5: "التسليم خلال 2 إلى 3 أيام",

    plan3_name: "حلول ويب مخصصة وتطبيقات متقدمة",
    plan3_price: "7,800 دج+ (780 ألف)",
    plan3_feat1: "تطبيق ويب متكامل من الصفر Full-Stack",
    plan3_feat2: "ربط قواعد البيانات وواجهات REST APIs والدفع",
    plan3_feat3: "دعم لغات متعددة وأنيميشن فائق السرعة",
    plan3_feat4: "سنة كاملة صيانة ودعم فني مجاناً 24/7",
    plan3_feat5: "خطة زمنية خاصة وبيئة تجارب مستقلة",

    btn_choose_plan: "اختر هذه الباقة",

    // Interactive Cost Calculator
    calc_tag: "حاسبة التكلفة المباشرة بالدينار",
    calc_title: "حاسبة تكلفة الموقع التفاعلية (دج)",
    calc_sub: "حدد مواصفات موقعك بدقة واحصل على السعر المخفض فوراً بالدينار الجزائري.",
    calc_lbl_pages: "عدد صفحات الموقع:",
    calc_lbl_type: "نوع وتعقيد الموقع:",
    calc_lbl_addons: "إضافات وميزات خاصة:",
    calc_addon_seo: "تهيئة متقدمة لقوقل وأرشفة SEO (+ 250 دج)",
    calc_addon_speed: "تحسين سرعة فائق للموقع (+ 200 دج)",
    calc_addon_lang: "نظام تعدد اللغات (+ 300 دج)",
    calc_addon_express: "تسليم سريع VIP خلال 24 ساعة (+ 500 دج)",
    calc_est_total: "التكلفة التقديرية الإجمالية:",
    btn_apply_calc: "🚀 اعتمد السعر واطلب الموقع الآن",

    // Reviews & Testimonials
    rev_tag: "آراء العملاء",
    rev_title: "ماذا يقول عملاؤنا",
    rev_sub: "تجارب حقيقية من أصحاب مشاريع ومطاعم وعيادات طوروا مواقعهم معنا.",

    // Tech Stack Matrix
    tech_tag: "التقنيات",
    tech_title: "التقنيات والمكتبات المستخدمة",
    tech_sub: "أعتمد على أحدث أدوات ومكتبات تطوير الويب لبناء مواقع فائقة السرعة والأمان.",

    // Order Section
    order_tag: "طلب موقع مخصص",
    order_title: "اطلب موقعك الإلكتروني الآن",
    order_sub: "املأ بيانات مشروعك والمواصفات التي تحتاجها، وسيصل طلبك فوراً لمصطفى عبر الإيميل والواتساب!",
    lbl_name: "اسمك أو اسم مشروعك",
    lbl_email: "بريدك الإلكتروني",
    lbl_phone: "رقم الهاتف / الواتساب",
    lbl_type: "نوع الموقع المطلوب",
    lbl_budget: "الميزانية المتوقعة",
    lbl_desc: "وصف المشروع والميزات المحددة",
    placeholder_desc: "اكتب تفاصيل الصفحات التي تحتاجها (مثل: الرئيسية، من نحن، قائمة الطعام، السلة، الحجز)، الألوان التي تفضلها، والموعد المحدد...",
    btn_submit_order: "إرسال طلب الموقع لمصطفى 🚀",

    // FAQ Section
    faq_tag: "أسئلة وأجوبة",
    faq_title: "الأسئلة الشائعة",
    faq_sub: "كل ما تحتاج معرفته قبل البدء في طلب موقعك.",
    q1: "كم يستغرق وقت تسليم الموقع؟",
    a1: "المواقع التعريفية وصفحات الهبوط تستغرق من 5 إلى 7 أيام عمل. المتاجر والأنظمة المخصصة تستغرق من 10 إلى 14 يوماً.",
    q2: "هل يمكنني تقديم صورة أو فكرة لتصميم يعجبني؟",
    a2: "نعم بكل تأكيد! يمكنك إرفاق أي صورة أو سكتش أو رابط موقع منافس في نموذج الطلب وسأبنيه وفق ذوقك تماماً.",
    q3: "هل سيكون الموقع متوافقاً مع الهواتف الذكية؟",
    a3: "نعم 100%، جميع المواقع تُبنى بمنهجية Mobile-First ومجربة على مختلف مقاسات الهواتف والأجهزة اللوحية.",
    q4: "كيف يتم التواصل والتعديلات أثناء العمل؟",
    a4: "نتواصل مباشرة عبر الواتساب والبريد مع توفير روابط معاينة مباشرة. يحق لك طلب تعديلات حتى تكون راضياً تماماً.",

    // About
    about_tag: "نبذة عني",
    about_title: "من هو مصطفى (Mst)",
    about_sub: "مطور ويب متخصص في بناء مواقع عالية الأداء وتصاميم واجهات تزيد مبيعاتك.",
    about_h3: "أساعد أصحاب الأعمال في تأسيس حضور رقمي قوي واحترافي.",
    about_p1: "أنا مصطفى، مطور مواقع ويب متكامل Full-Stack. متخصص في برمجة مواقع عصرية فائقة السرعة وسهلة الاستخدام تجلب لك المزيد من العملاء.",
    about_p2: "من صفحات الهبوط للشركات وحتى المتاجر الإلكترونية ومنصات الحجوزات الطبية والمطاعم، أقدم حلولاً برمجية متكاملة تليق بعلامتك التجارية.",
    feat_fast: "سرعة تحميل خارقة",
    feat_mobile: "متوافق 100% مع الهواتف",
    feat_seo: "مهيأ لقوقل ومحركات البحث",
    feat_clean: "كود نظيف وآمن",

    // Services
    serv_tag: "خدماتي",
    serv_title: "ماذا أقدم لمشروعك",
    serv_sub: "خدمات برمجية احترافية مصممة خصيصاً لتلبية احتياجات عملك بدقة.",
    s1_title: "مواقع الشركات والمشاريع",
    s1_desc: "مواقع مخصصة للمطاعم، العيادات، الوكالات العقارية، قاعات الرياضة والمحلات مصممة لجذب الزبائن.",
    s2_title: "المتاجر الإلكترونية",
    s2_desc: "متاجر إلكترونية عصرية مع سلة مشتريات ذكية، كتالوج منتجات، كوبونات خصم، والدفع الإلكتروني.",
    s3_title: "تطوير وتسريع المواقع القديمة",
    s3_desc: "إعادة تصميم موقعك القديم وتحويله إلى تجربة فائقة السرعة ومتوافقة مع أحدث معايير قوقل.",

    // Contact
    contact_tag: "تواصل معي",
    contact_title: "دعنا نناقش مشروعك القادم",
    contact_sub: "لديك استفسار أو ترغب في استشارة سريعة؟ تواصل معي مباشرة.",
    lbl_direct_email: "البريد الإلكتروني المباشر",
    lbl_location: "الموقع والجاهزية",
    location_val: "الجزائر • متاح للمشاريع عن بعد محلياً ودولياً",
    btn_send_msg: "إرسال رسالة مباشرة لمصطفى",

    // Footer
    footer_text: "© 2026 مصطفى (Mst). مطور مواقع ويب •"
  },

  fr: {
    // Nav
    nav_home: "Accueil",
    nav_projects: "Sites Réels",
    nav_process: "Processus",
    nav_pricing: "Tarifs",
    nav_order: "Commander un Site",
    nav_faq: "FAQ",
    nav_about: "À Propos",
    nav_services: "Services",
    nav_contact: "Contact",
    nav_admin: "Panneau de Commandes",
    nav_signin: "Connexion",
    nav_calc: "Calculateur de Prix",
    nav_reviews: "Avis Clients",

    // Hero
    status_badge: "Disponible pour Projets Clients & Sites Sur-Mesure",
    hero_title_prefix: "Bonjour, je suis",
    hero_title_suffix: "Développeur Web.",
    hero_desc: "Je conçois et développe des sites web ultra-rapides, modernes et adaptés aux mobiles pour entreprises, restaurants, cliniques, immobilier, salles de sport et boutiques e-commerce.",
    btn_order_now: "Commander Votre Site Web 🚀",
    btn_browse_live: "Explorer les Sites Réels",

    // Stats
    stat_exp: "Ans d'Expérience",
    stat_deliv: "Sites Livrés",
    stat_sat: "Satisfaction Client",
    stat_speed: "Score de Vitesse Google",

    // Process Steps
    proc_tag: "Processus",
    proc_title: "Comment Je Développe Votre Site",
    proc_sub: "Un processus clair et transparent en 4 étapes, de l'idée au lancement réussi.",
    proc_step1_title: "1. Stratégie & Structure",
    proc_step1_desc: "Nous analysons vos objectifs commerciaux, votre audience et définissons la structure.",
    proc_step2_title: "2. Design Moderne & UX",
    proc_step2_desc: "Création de visuels élégants avec vos couleurs préférées et maquettes soignées.",
    proc_step3_title: "3. Code Propre & Vitesse",
    proc_step3_desc: "Développement en HTML/CSS/JS/React, optimisation des images et du référencement SEO.",
    proc_step4_title: "4. Lancement & Support",
    proc_step4_desc: "Déploiement sur votre domaine, configuration des formulaires et maintenance continue.",

    // Projects Section
    sec_portfolio_tag: "Portfolio Réel (9 Sites Web)",
    sec_portfolio_title: "Explorez des Sites Clients Réels",
    sec_portfolio_sub: "Cliquez sur 'Ouvrir le Site Web 🌐' pour explorer des sites autonomes créés pour de vraies entreprises.",
    btn_open_site: "Ouvrir le Site Web 🌐",

    // Real projects
    p1_badge: "Restauration & Gastronomie",
    p1_title: "Restaurant Le Gourmet",
    p1_desc: "Site de restaurant de luxe avec menu illustré, tarifs, et réservation de table en ligne.",

    p2_badge: "Fitness & Salle de Sport",
    p2_title: "Apex Fitness Club",
    p2_desc: "Site de club de fitness moderne avec programmes d'entraînement, tarifs et inscription pass gratuit.",

    p3_badge: "Location de Voitures & Luxe",
    p3_title: "DriveLux Motors",
    p3_desc: "Portail de location de supercars et véhicules de luxe avec tarifs journaliers et réservation chauffeur.",

    p4_badge: "SaaS & Automatisation",
    p4_title: "Plateforme CloudFlow SaaS",
    p4_desc: "Landing page moderne d'automatisation des flux de travail avec tarification interactive.",

    p5_badge: "Café Spécialisé & Boulangerie",
    p5_title: "Torréfaction Artisan Roast",
    p5_desc: "Boutique de grains de café avec notes de dégustation, guides d'extraction et commande en ligne.",

    p6_badge: "Agence Digitale / B2B",
    p6_title: "Agence Pulse Creative",
    p6_desc: "Vitrine d'agence avec services, études de cas clients et demande de devis instantanée.",

    p7_badge: "Immobilier / Villas de Luxe",
    p7_title: "Horizon Luxury Homes",
    p7_desc: "Plateforme immobilière avec filtres de recherche, photos de villas et réservation de visite.",

    p8_badge: "Santé & Clinique Médicale",
    p8_title: "Clinique Médicale MediCare",
    p8_desc: "Site de clinique avec profils de médecins et prise de rendez-vous en ligne.",

    p9_badge: "E-Commerce & Mode",
    p9_title: "Boutique Vogue Streetwear",
    p9_desc: "Boutique en ligne avec catalogue de vêtements, panier latéral fluide et paiement rapide.",

    // Pricing Packages
    price_tag: "Prix Imbattables en Dinar (DA)",
    price_title: "Packs de Développement Web (DA)",
    price_sub: "Forfaits ultra-économiques en Dinar Algérien (DA). Accessible à chaque commerce, artisan et startup.",
    plan1_name: "Site Vitrine Entreprise",
    plan1_price: "1 800 DA (180 000 Centimes)",
    plan1_feat1: "Jusqu'à 5 Pages Responsive",
    plan1_feat2: "Optimisation Mobile & Tablette",
    plan1_feat3: "Formulaire de Contact vers Email & WhatsApp",
    plan1_feat4: "Configuration SEO Google & Map",
    plan1_feat5: "Livraison Ultra-Rapide en 24-48h",

    plan2_name: "Pro E-Commerce / Réservations",
    plan2_price: "4 500 DA (450 000 Centimes)",
    plan2_feat1: "Boutique en Ligne ou Système de Réservation",
    plan2_feat2: "Intégration BaridiMob, Edahabia & Panier",
    plan2_feat3: "Catalogue Produits / Menu",
    plan2_feat4: "Tableau de Bord Administrateur",
    plan2_feat5: "Livraison Rapide en 2 à 3 Jours",

    plan3_name: "Solution Sur-Mesure Enterprise & SaaS",
    plan3_price: "7 800 DA+ (780 000 Centimes)",
    plan3_feat1: "Application Web Full-Stack Sur-Mesure",
    plan3_feat2: "Intégration Base de Données & API REST",
    plan3_feat3: "Multilingue & Animations UI Avancées",
    plan3_feat4: "1 An de Maintenance & Support VIP 24/7",
    plan3_feat5: "Planning Personnalisé & Environnement Dédié",

    btn_choose_plan: "Choisir Ce Pack",

    // Interactive Cost Calculator
    calc_tag: "Estimation Prix Réduit",
    calc_title: "Calculateur de Prix Interactif (DA)",
    calc_sub: "Personnalisez votre projet pour obtenir une estimation immédiate à prix imbattable en Dinar Algérien (DA).",
    calc_lbl_pages: "Nombre de Pages :",
    calc_lbl_type: "Type & Complexité :",
    calc_lbl_addons: "Options Supplémentaires :",
    calc_addon_seo: "SEO Avancé & Indexation Google (+ 250 DA)",
    calc_addon_speed: "Optimisation Vitesse Maximale (+ 200 DA)",
    calc_addon_lang: "Système Multilingue (+ 300 DA)",
    calc_addon_express: "Livraison Express VIP 24h (+ 500 DA)",
    calc_est_total: "Investissement Estimé :",
    btn_apply_calc: "🚀 Valider l'Estimation & Commander",

    // Reviews & Testimonials
    rev_tag: "Témoignages",
    rev_title: "Ce Que Disent Mes Clients",
    rev_sub: "Retours d'expérience de propriétaires d'entreprises ayant développé leur site avec moi.",

    // Tech Stack Matrix
    tech_tag: "Technologies",
    tech_title: "Stack Technique & Outils",
    tech_sub: "Je développe des applications web performantes avec des outils modernes.",

    // Order Section
    order_tag: "Demande de Site Sur-Mesure",
    order_title: "Commander Votre Site Web",
    order_sub: "Remplissez vos besoins et votre demande arrive directement dans la boîte mail et WhatsApp de Mustapha !",
    lbl_name: "Votre Nom / Nom de l'Entreprise",
    lbl_email: "Votre Adresse Email",
    lbl_phone: "Numéro Téléphone / WhatsApp",
    lbl_type: "Type de Site Web",
    lbl_budget: "Budget Estimé",
    lbl_upload: "Téléverser une Photo / Maquette de Référence (Optionnel)",
    upload_hint: "Cliquez ici pour téléverser une photo ou idée de design",
    upload_formats: "Prend en charge PNG, JPG, JPEG, WebP",
    lbl_desc: "Description du Projet & Fonctionnalités",
    placeholder_desc: "Décrivez les pages souhaitées (Accueil, À Propos, Menu, Panier, Formulaire), vos couleurs et vos délais...",
    btn_submit_order: "Envoyer la Commande à Mustapha 🚀",

    // FAQ Section
    faq_tag: "Questions & Réponses",
    faq_title: "Foire Aux Questions",
    faq_sub: "Tout ce que vous devez savoir avant de commander votre site web.",
    q1: "Combien de temps faut-il pour livrer mon site ?",
    a1: "Les sites vitrines standards prennent entre 5 et 7 jours ouvrés. Les boutiques e-commerce et applications sur-mesure prennent entre 10 et 14 jours.",
    q2: "Puis-je fournir ma propre idée de design ou un croquis ?",
    a2: "Oui absolument ! Vous pouvez joindre une photo, un croquis ou le lien d'un site modèle dans le formulaire ci-dessus.",
    q3: "Mon site sera-t-il parfaitement adapté aux smartphones ?",
    a3: "Oui à 100%. Tous les sites sont conçus selon l'approche Mobile-First et testés sur smartphones, tablettes et grands écrans.",
    q4: "Comment se déroulent la communication et les révisions ?",
    a4: "Nous échangeons directement via WhatsApp, Email ou Google Meet avec des liens de prévisualisation en direct.",

    // About
    about_tag: "À Propos",
    about_title: "À Propos de Mustapha (Mst)",
    about_sub: "Développeur web dédié fournissant des sites performants et des architectures propres.",
    about_h3: "J'aide les entreprises à créer une présence web moderne et percutante.",
    about_p1: "Je suis Mustapha, développeur web Full-Stack. Je suis spécialisé dans la création de sites web ultra-rapides et adaptés aux mobiles.",
    about_p2: "Des landing pages d'entreprises aux boutiques e-commerce interactives et systèmes de réservation, je livre des solutions complètes.",
    feat_fast: "Vitesse de Chargement Éclair",
    feat_mobile: "100% Adapté aux Mobiles",
    feat_seo: "Optimisé pour Google (SEO)",
    feat_clean: "Code Propre & Sécurisé",

    // Services
    serv_tag: "Services",
    serv_title: "Ce Que Je Peux Faire Pour Vous",
    serv_sub: "Des services de développement web professionnels adaptés aux besoins de votre entreprise.",
    s1_title: "Sites Vitrines d'Entreprise",
    s1_desc: "Sites sur-mesure pour restaurants, cliniques, agences immobilières, salles de sport et commerces.",
    s2_title: "Boutiques E-Commerce",
    s2_desc: "Boutiques en ligne complètes avec panier fluide, catalogue de produits, codes promo et paiement.",
    s3_title: "Refonte de Site & Vitesse",
    s3_desc: "Modernisez votre site existant en une expérience web ultra-rapide optimisée pour Google.",

    // Contact
    contact_tag: "Contact",
    contact_title: "Parlons de Votre Projet",
    contact_sub: "Vous avez des questions ou souhaitez un conseil rapide ? Contactez directement Mustapha.",
    lbl_direct_email: "Email Direct",
    lbl_location: "Localisation & Disponibilité",
    location_val: "Algérie • Ouvert aux Projets à Distance dans le Monde Entier",
    btn_send_msg: "Envoyer un Message Direct à Mustapha",

    // Footer
    footer_text: "© 2026 Mustapha (Mst). Portfolio Développeur Web •"
  }
};

window.I18N = {
  currentLang: localStorage.getItem('site_lang') || 'en',

  init() {
    this.setLanguage(this.currentLang);
  },

  setLanguage(lang) {
    if (!translations[lang]) lang = 'en';
    this.currentLang = lang;
    localStorage.setItem('site_lang', lang);

    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    // Update Flag and text in navbar button
    const btnText = document.getElementById('lang-btn-text');
    if (btnText) {
      if (lang === 'ar') btnText.innerHTML = '🇩🇿 العربية';
      else if (lang === 'fr') btnText.innerHTML = '🇫🇷 Français';
      else btnText.innerHTML = '🇺🇸 English';
    }

    // Apply translations to all [data-i18n]
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });

    // Update placeholders
    const placeholders = document.querySelectorAll('[data-i18n-placeholder]');
    placeholders.forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (translations[lang] && translations[lang][key]) {
        el.setAttribute('placeholder', translations[lang][key]);
      }
    });
  }
};
