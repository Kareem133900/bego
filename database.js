// Database.js - قاعدة البيانات المركزية
// هذا الملف يحتوي على جميع بيانات السيارات والخدمات وباقات الصيانة

const carsData = [
    {
        id: 1,
        name: "Peugeot 308",
        category: "sedan",
        price: "899,000",
        year: 2024,
        image: "تفاصيل السيارات/308/1.avif",
        images: [
            "تفاصيل السيارات/308/1.avif",
            "تفاصيل السيارات/308/2.avif",
            "تفاصيل السيارات/308/3.webp",
            "تفاصيل السيارات/308/4.webp"
        ],
        description: "سيارة عائلية أنيقة وعملية مع أداء متميز وراحة عالية",
        specs: {
            hp: "130 حصان",
            engine: "1.2L Turbo",
            accel: "0-100: 9.5ث",
            fuel: "5.2L/100km"
        },
        features: ["ABS", "Airbags", "CD Player", "Power Windows", "Air Conditioning", "Power Steering"]
    },
    {
        id: 2,
        name: "Peugeot 3008",
        category: "suv",
        price: "1,250,000",
        year: 2024,
        image: "تفاصيل السيارات/Peugeot 3008 2025/1.avif",
        images: [
            "تفاصيل السيارات/Peugeot 3008 2025/1.avif",
            "تفاصيل السيارات/Peugeot 3008 2025/2.webp",
            "تفاصيل السيارات/Peugeot 3008 2025/3.jpg",
            "تفاصيل السيارات/Peugeot 3008 2025/4.avif"
        ],
        description: "SUV فاخر مع تصميم عصري وتكنولوجيا متقدمة وراحة قصوى",
        specs: {
            hp: "160 حصان",
            engine: "1.5L BlueHDi",
            accel: "0-100: 8.2ث",
            fuel: "4.8L/100km"
        },
        features: ["4WD", "Panoramic Roof", "Leather Seats", "Navigation"]
    },
    {
        id: 3,
        name: "Peugeot 2008",
        category: "suv",
        price: "855,000",
        year: 2024,
        image: "تفاصيل السيارات/Peugeot 2008 2025/1.avif",
        images: [
            "تفاصيل السيارات/Peugeot 2008 2025/1.avif",
            "تفاصيل السيارات/Peugeot 2008 2025/2.webp",
            "تفاصيل السيارات/Peugeot 2008 2025/3.webp",
            "تفاصيل السيارات/Peugeot 2008 2025/4.webp"

        ],
        description: "SUV مدمج عملي وآمن للعائلات الصغيرة",
        specs: {
            hp: "110 حصان",
            engine: "1.2L",
            accel: "0-100: 10.8ث",
            fuel: "5.8L/100km"
        },
        features: ["ABS", "ESP", "Hill Start Assist", "Reversing Camera"]
    },
    {
        id: 4,
        name: "Peugeot 508",
        category: "sedan",
        price: "1,550,000",
        year: 2024,
        image: "تفاصيل السيارات/Peugeot 508 2025/1.webp",
        images: [
            "تفاصيل السيارات/Peugeot 508 2025/1.webp",
            "تفاصيل السيارات/Peugeot 508 2025/2.jpg",
            "تفاصيل السيارات/Peugeot 508 2025/3.webp",
            "تفاصيل السيارات/Peugeot 508 2025/4.jpg"
        ],
        description: "سيارة فاخرة مع أداء عالي وراحة فائقة",
        specs: {
            hp: "180 حصان",
            engine: "1.6L Turbo",
            accel: "0-100: 7.5ث",
            fuel: "6.2L/100km"
        },
        features: ["Leather Interior", "Sunroof", "Premium Sound", "Advanced Safety"]
    },
    {
        id: 5,
        name: "Peugeot 5008",
        category: "suv",
        price: "1,650,000",
        year: 2024,
        image: "تفاصيل السيارات/5008/1.avif",
        images: [
            "تفاصيل السيارات/5008/1.avif",
            "تفاصيل السيارات/5008/2.avif",
            "تفاصيل السيارات/5008/3.avif",
            "تفاصيل السيارات/5008/4.avif"
        ],
        description: "SUV سبع مقاعد عائلي فاخر ومريح",
        specs: {
            hp: "180 حصان",
            engine: "1.6L Turbo",
            accel: "0-100: 7.8ث",
            fuel: "7.2L/100km"
        },
        features: ["7 Seats", "Panoramic Roof", "Premium Audio", "Cruise Control"]
    },
    {
        id: 6,
        name: "Peugeot 208",
        category: "hatchback",
        price: "450,000",
        year: 2023,
        image: "تفاصيل السيارات/208/PEUGEOT_208_HYBRID_Atouts1_632x632.webp",
        images: [
            "تفاصيل السيارات/208/PEUGEOT_208_HYBRID_Atouts1_632x632.webp",
            "تفاصيل السيارات/208/2.webp",
            "تفاصيل السيارات/208/3.avif",
            "تفاصيل السيارات/208/4.webp"
        ],
        description: "سيارة بنزين بسيطة وعملية واقتصادية",
        specs: {
            hp: "75 حصان",
            engine: "1.4L",
            accel: "0-100: 12ث",
            fuel: "6.5L/100km"
        },
        features: ["ABS", "Power Steering", "CD Player", "Central Locking"]
    },
    {
        id: 7,
        name: "Peugeot Expert",
        category: "van",
        price: "950,000",
        year: 2024,
        image: "تفاصيل السيارات/Peugeot Expert/1.avif",
        images: [
            "تفاصيل السيارات/Peugeot Expert/1.avif",
            "تفاصيل السيارات/Peugeot Expert/2.avif",
            "تفاصيل السيارات/Peugeot Expert/3.avif",
            "تفاصيل السيارات/Peugeot Expert/4.webp"
        ],
        description: "سيارة نقل عملية ذات سعة تخزين كبيرة",
        specs: {
            hp: "120 حصان",
            engine: "1.6L",
            accel: "0-100: 13ث",
            fuel: "8.5L/100km"
        },
        features: ["ABS", "Power Steering", "Traction Control", "Roof Bars"]
    },
    {
        id: 8,
        name: "Peugeot 301",
        category: "sedan",
        price: "550,000",
        year: 2023,
        image: "تفاصيل السيارات/Peugeot 301 2025/1.avif",
        images: [
            "تفاصيل السيارات/Peugeot 301 2025/1.avif",
            "تفاصيل السيارات/Peugeot 301 2025/2.jpg",
            "تفاصيل السيارات/Peugeot 301 2025/3.avif",
            "تفاصيل السيارات/Peugeot 301 2025/4.avif"
        ],
        description: "سيارة عملية اقتصادية مع راحة جيدة",
        specs: {
            hp: "82 حصان",
            engine: "1.2L",
            accel: "0-100: 11.2ث",
            fuel: "5.9L/100km"
        },
        features: ["ABS", "Airbags", "Power Windows", "Electric Mirrors"]
    },
    {
        id: 9,
        name: "Peugeot 408",
        category: "sedan",
        price: "700,000",
        year: 2024,
        image: "تفاصيل السيارات/408/1.avif",
        images: [
            "تفاصيل السيارات/408/1.avif",
            "تفاصيل السيارات/408/2.avif",
            "تفاصيل السيارات/408/3.avif",
            "تفاصيل السيارات/408/4.avif"
        ],
        description: "سيارة كلاسيكية أنيقة مع أداء موثوق",
        specs: {
            hp: "100 حصان",
            engine: "1.3L",
            accel: "0-100: 10.5ث",
            fuel: "6L/100km"
        },
        features: ["ABS", "Power Steering", "Air Conditioning", "CD Player"]
    }
];

// Services Data
const servicesData = [
    {
        id: 1,
        name: "صيانة دورية",
        icon: "fa-wrench",
        description: "صيانة شاملة دورية للسيارة بتغيير الزيت والفلاتر",
        details: "فحص دوري شامل لجميع مكونات السيارة"
    },
    {
        id: 2,
        name: "تصليح المحرك",
        icon: "fa-cog",
        description: "تصليح وصيانة محركات السيارات المختلفة",
        details: "فحص وإصلاح شامل لجميع أعطال المحرك"
    },
    {
        id: 3,
        name: "نظام الفرامل",
        icon: "fa-shield-alt",
        description: "فحص وإصلاح أنظمة الفرامل المتقدمة",
        details: "فحص وتبديل أقساط الفرامل والزيت"
    },
    {
        id: 4,
        name: "إصلاح البطارية",
        icon: "fa-battery-full",
        description: "فحص واستبدال بطاريات السيارات",
        details: "بطاريات أصلية بضمان شامل"
    },
    {
        id: 5,
        name: "صيانة الهيكل",
        icon: "fa-car",
        description: "إصلاح وطلاء هياكل السيارات",
        details: "إصلاح الحوادث وإعادة الهيكل"
    },
    {
        id: 6,
        name: "خدمة الإطارات",
        icon: "fa-ring",
        description: "تبديل وإصلاح إطارات السيارات",
        details: "توازن واصطفاف الإطارات المتقدم"
    }
];

// Maintenance Plans Data
const plansData = [
    {
        id: 1,
        name: "الباقة الأساسية",
        price: 5000,
        badge: "أساسي",
        features: [
            "صيانة دورية واحدة",
            "فحص سنوي مجاني",
            "خصم 10% على الخدمات",
            "دعم هاتفي"
        ]
    },
    {
        id: 2,
        name: "الباقة المتوسطة",
        price: 12000,
        badge: "الأفضل",
        featured: true,
        description: "الخيار الأمثل للسائقين الذين يقودون السيارة بانتظام",
        features: [
            "صيانة دورية مرتين سنوياً",
            "فحص شامل مجاني كل 6 أشهر",
            "خصم 15% على جميع الخدمات الإضافية",
            "نقل وتوصيل المسافرين مجاني",
            "استبدال زيوت وفلاتر أصلية"
        ]
    },
    {
        id: 3,
        name: "الباقة المميزة",
        price: 20000,
        badge: "مميز",
        description: "أفضل باقة توفر حماية شاملة لسيارتك",
        features: [
            "صيانة دورية غير محدودة طوال السنة",
            "فحص دوري شامل مرة كل شهر",
            "خصم 25% على جميع الخدمات والقطع الأصلية",
            "نقل وتوصيل المسافرين مجاني 24/7",
            "خدمة سيارة بديلة أثناء الصيانة",
            "ضمان شامل على جميع الخدمات"
        ]
    }
];

// معلومات إضافية عن الضمان والخدمات
const warranty_info = {
    period: "12 شهر",
    coverage: "جميع قطع الاستبدال والعمل",
    transfer: "قابل للنقل بين المالكين",
    support: "دعم فني 24/7"
};

// معايير المقارنة الإضافية
const comparison_specs = {
    price: "السعر",
    year: "سنة الصنع",
    category: "الفئة",
    description: "الوصف",
    hp: "قوة المحرك",
    engine: "نوع المحرك",
    accel: "التسارع 0-100",
    fuel: "استهلاك الوقود"
};
