/**
 * ============================================================
 * ملف إعدادات وبيانات المطعم (قابل للتعديل بالكامل)
 * Restaurant Configuration & Editable Sample Data
 * ============================================================
 *
 * ملاحظة مهمة:
 * جميع الأسعار والبيانات وأرقام التواصل هنا هي بيانات تجريبية/نماذج
 * قابلة للتعديل قبل النشر الرسمي للموقع.
 * لاستبدال أي صورة: ضع صورتك داخل مجلد `public/images/` بنفس الاسم
 * أو عدّل مسار `image` في هذا الملف.
 */

export const RESTAURANT_CONFIG = {
  // هوية المطعم
  name: 'Java Zone',
  nameShort: 'Java Zone',
  subtitle: 'مذاقات شرقية وعصرية فاخرة',
  tagline: 'أشهى الأطباق.. تجربة طعام لا تُنسى',
  heroDescription:
    'مطبخ يجمع بين دفء الضيافة العربية وأناقة التقديم العصري، بأطباق مُحضّرة طازجة يومياً ومكونات مختارة بعناية لتمنحك لحظات لا تُنسى.',
  sampleDataNotice:
    'الأسعار والأصناف المعروضة حالياً نماذج تجريبية قابلة للتعديل لحين اعتماد المنيو الرسمي والأسعار النهائية.',

  // بيانات التواصل (من خرائط Google - Java Zone الأقصر)
  whatsappNumber: '201040965558',
  phoneDisplay: '+20 104 096 5558',
  address: 'PJ2Q+QRQ، كورنيش النيل، مدينة الأقصر، محافظة الأقصر 1362501',
  workingHours: 'يومياً من 8:00 صباحاً حتى 3:00 فجراً',

  // روابط السوشيال ميديا (استبدل بالروابط الحقيقية)
  social: {
    instagram: 'https://instagram.com/', // ← رابط حساب إنستجرام
    facebook: 'https://facebook.com/',   // ← رابط صفحة فيسبوك
  },

  // رابط خريطة جوجل (موقع Java Zone - كورنيش النيل، الأقصر)
  googleMapsEmbedUrl: 'https://www.google.com/maps?q=JAVA+ZONE,+Kornish+Al+Nile,+Luxor,+Egypt&output=embed',
  googleMapsLink: 'https://maps.app.goo.gl/vm39XAChaFRAPMbn8',

  // عملة العرض
  currency: 'ج.م',

  // صورة البانر الرئيسي (Hero)
  heroImage: './images/hero-feast.jpg',
};

// قائمة التنقل الرئيسية
export const NAV_LINKS = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'menu', label: 'المنيو' },
  { id: 'about', label: 'من نحن' },
  { id: 'gallery', label: 'معرض الصور' },
  { id: 'contact', label: 'تواصل معنا' },
];

// أقسام المنيو المطلوبة
export const MENU_CATEGORIES = [
  { id: 'all', label: 'الكل' },
  { id: 'hotdrinks', label: 'المشروبات الساخنة' },
  { id: 'juices', label: 'العصائر' },
  { id: 'icedrinks', label: 'المشروبات المثلجة' },
  { id: 'slush', label: 'السلاش' },
  { id: 'milkshake', label: 'الميلك شيك' },
  { id: 'cocktail', label: 'الكوكتيل' },
  { id: 'smoothie', label: 'السموزي' },
];

/**
 * أصناف المنيو التجريبية (قابلة للتعديل والحذف والإضافة)
 * كل سعر مكتوب بالجنيه المصري كقيمة تجريبية توضيحية فقط
 */
export const MENU_ITEMS = [
  { id: 'hot-26', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Hot Cider', description: 'هوت سايدر دافئ.', price: 40, image: './images/tea-herbal.jpg' },
  { id: 'hot-27', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Red Bull Espresso', description: 'ريد بول مع شوت إسبريسو.', price: 120, image: './images/cappuccino.jpg' },
  { id: 'hot-28', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Cappuccino', description: 'كابتشينو برغوة غنية.', price: 70, image: './images/latte-art.jpg' },
  { id: 'hot-29', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Nescafe Black', description: 'نسكافيه بلاك.', price: 45, image: './images/cappuccino.jpg' },
  { id: 'hot-30', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Java Cappuccino', description: 'جافا كابتشينو مميز.', price: 85, image: './images/latte-art.jpg' },
  { id: 'hot-31', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Nescafe With Milk', description: 'نسكافيه بالحليب.', price: 55, image: './images/cappuccino.jpg' },
  { id: 'juice-1', category: 'juices', categoryLabel: 'العصائر', name: 'Lemon', description: 'عصير ليمون طازج.', price: 45, image: './images/lemon-mint.jpg' },
  { id: 'juice-2', category: 'juices', categoryLabel: 'العصائر', name: 'Banana With Milk', description: 'موز بالحليب طازج.', price: 50, image: './images/orange-juice.jpg' },
  { id: 'juice-3', category: 'juices', categoryLabel: 'العصائر', name: 'Lemon Mint', description: 'ليمون بالنعناع الطازج.', price: 50, image: './images/lemon-mint.jpg' },
  { id: 'juice-4', category: 'juices', categoryLabel: 'العصائر', name: 'Strawberry', description: 'عصير فراولة طازج.', price: 70, image: './images/mocktails.jpg' },
  { id: 'juice-5', category: 'juices', categoryLabel: 'العصائر', name: 'Watermelon', description: 'عصير بطيخ منعش.', price: 55, image: './images/mocktails.jpg' },
  { id: 'juice-6', category: 'juices', categoryLabel: 'العصائر', name: 'Strawberry With Milk', description: 'فراولة بالحليب.', price: 80, image: './images/mocktails.jpg' },
  { id: 'juice-7', category: 'juices', categoryLabel: 'العصائر', name: 'Peach', description: 'عصير خوخ طازج.', price: 70, image: './images/mango-juice.jpg' },
  { id: 'juice-8', category: 'juices', categoryLabel: 'العصائر', name: 'Guava', description: 'عصير جوافة طازج.', price: 50, image: './images/lemon-mint.jpg' },
  { id: 'juice-9', category: 'juices', categoryLabel: 'العصائر', name: 'Kiwi', description: 'عصير كيوي طازج.', price: 95, image: './images/lemon-mint.jpg' },
  { id: 'juice-10', category: 'juices', categoryLabel: 'العصائر', name: 'Watermelon Mint', description: 'بطيخ بالنعناع المنعش.', price: 60, image: './images/mocktails.jpg' },
  { id: 'juice-11', category: 'juices', categoryLabel: 'العصائر', name: 'Guava With Milk', description: 'جوافة بالحليب.', price: 60, image: './images/lemon-mint.jpg' },
  { id: 'juice-12', category: 'juices', categoryLabel: 'العصائر', name: 'Mango', description: 'عصير مانجو طازج.', price: 70, image: './images/mango-juice.jpg' },
  { id: 'juice-13', category: 'juices', categoryLabel: 'العصائر', name: 'Pomegranate', description: 'عصير رمان طازج.', price: 50, image: './images/mocktails.jpg' },
  { id: 'juice-14', category: 'juices', categoryLabel: 'العصائر', name: 'Avocado', description: 'عصير أفوكادو طازج.', price: 130, image: './images/avocado-smoothie.jpg' },
  { id: 'ice-1', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Frappuccino Classic', description: 'فرابتشينو كلاسيك مثلج.', price: 95, image: './images/frappe.jpg' },
  { id: 'ice-2', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Frappuccino Chocolate', description: 'فرابتشينو شوكولاتة مثلج.', price: 95, image: './images/frappe.jpg' },
  { id: 'ice-3', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Frappuccino Caramel', description: 'فرابتشينو كراميل مثلج.', price: 95, image: './images/frappe.jpg' },
  { id: 'ice-4', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Ice Mocha/Ice White', description: 'آيس موكا / آيس وايت موكا.', price: 70, image: './images/iced-latte.jpg' },
  { id: 'ice-5', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Chocolate Mocha', description: 'شوكولاتة موكا مثلجة.', price: 75, image: './images/latte-art.jpg' },
  { id: 'ice-6', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Ice Pistachio Latte', description: 'آيس بستاشيو لاتيه.', price: 60, image: './images/iced-latte.jpg' },
  { id: 'ice-7', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Ice Lotus Latte', description: 'آيس لوتس لاتيه.', price: 80, image: './images/iced-latte.jpg' },
  { id: 'ice-8', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Ice Spanish Latte', description: 'آيس سبانيش لاتيه.', price: 85, image: './images/iced-latte.jpg' },
  { id: 'ice-9', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Ice Americano', description: 'آيس أمريكانو.', price: 65, image: './images/iced-latte.jpg' },
  { id: 'ice-10', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Ice Cappuccino', description: 'آيس كابتشينو.', price: 65, image: './images/iced-latte.jpg' },
  { id: 'ice-11', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Frappe Classic', description: 'فرابيه كلاسيك.', price: 65, image: './images/frappe.jpg' },
  { id: 'ice-12', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Frappe Nutella', description: 'فرابيه نوتيلا.', price: 75, image: './images/frappe.jpg' },
  { id: 'ice-13', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Frappe Chocolate', description: 'فرابيه شوكولاتة.', price: 75, image: './images/frappe.jpg' },
  { id: 'ice-14', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Frappe Caramel', description: 'فرابيه كراميل.', price: 75, image: './images/frappe.jpg' },
  { id: 'ice-15', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Frappe Mocha', description: 'فرابيه موكا.', price: 75, image: './images/frappe.jpg' },
  { id: 'ice-16', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Frappe Lotus', description: 'فرابيه لوتس.', price: 75, image: './images/frappe.jpg' },
  { id: 'ice-17', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Frappe Pistachio', description: 'فرابيه بستاشيو.', price: 85, image: './images/frappe.jpg' },
  { id: 'ice-18', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Frappe Oreo', description: 'فرابيه أوريو.', price: 80, image: './images/frappe.jpg' },
  { id: 'ice-19', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Ice Matcha Latte', description: 'آيس ماتشا لاتيه.', price: 85, image: './images/tea-green.jpg' },
  { id: 'ice-20', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Ice Coffee Boba', description: 'آيس كوفي بوبا.', price: 95, image: './images/iced-latte.jpg' },
  { id: 'ice-21', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'Ice Coffee', description: 'آيس كوفي.', price: 70, image: './images/iced-latte.jpg' },
  { id: 'slush-1', category: 'slush', categoryLabel: 'السلاش', name: 'Sunshine Slush', description: 'صن شاين سلاش.', price: 80, image: './images/mocktails.jpg' },
  { id: 'slush-2', category: 'slush', categoryLabel: 'السلاش', name: 'Sunrise Slush', description: 'صن رايز سلاش.', price: 80, image: './images/mocktails.jpg' },
  { id: 'slush-3', category: 'slush', categoryLabel: 'السلاش', name: 'Flavor Slush', description: 'فليفور سلاش.', price: 80, image: './images/mocktails.jpg' },
  { id: 'slush-4', category: 'slush', categoryLabel: 'السلاش', name: 'Blue Sky Slush', description: 'بلو سكاي سلاش.', price: 80, image: './images/mocktails.jpg' },
  { id: 'slush-5', category: 'slush', categoryLabel: 'السلاش', name: 'Blue Red Soda Slush', description: 'بلو ريد صودا سلاش.', price: 99, image: './images/mocktails.jpg' },
  { id: 'slush-6', category: 'slush', categoryLabel: 'السلاش', name: 'Revolution Slush', description: 'ريفولوشن سلاش.', price: 135, image: './images/mocktails.jpg' },
  { id: 'slush-7', category: 'slush', categoryLabel: 'السلاش', name: 'Passion Strawberry', description: 'باشن ستروبيري سلاش.', price: 99, image: './images/mocktails.jpg' },
  { id: 'slush-8', category: 'slush', categoryLabel: 'السلاش', name: 'Passion Kiwi Slush', description: 'باشن كيوي سلاش.', price: 99, image: './images/lemon-mint.jpg' },
  { id: 'shake-1', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'Boba Milkshake', description: 'ميلك شيك بوبا.', price: 160, image: './images/milkshake-straw.jpg' },
  { id: 'shake-2', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'Oreo Milkshake', description: 'ميلك شيك أوريو.', price: 125, image: './images/milkshake-choc.jpg' },
  { id: 'shake-3', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'Mango Peach Milkshake', description: 'ميلك شيك مانجو خوخ.', price: 125, image: './images/milkshake-choc.jpg' },
  { id: 'shake-4', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'Crunchy Milkshake', description: 'كرانشي ميلك شيك.', price: 160, image: './images/milkshake-choc.jpg' },
  { id: 'shake-5', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'Ice Blend Milkshake', description: 'آيس بليند ميلك شيك.', price: 165, image: './images/iced-latte.jpg' },
  { id: 'shake-6', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'Chocolate Milkshake', description: 'ميلك شيك شوكولاتة.', price: 125, image: './images/milkshake-choc.jpg' },
  { id: 'shake-7', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'Mango Milkshake', description: 'ميلك شيك مانجو.', price: 125, image: './images/milkshake-choc.jpg' },
  { id: 'shake-8', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'Strawberry Milkshake', description: 'ميلك شيك فراولة.', price: 125, image: './images/milkshake-straw.jpg' },
  { id: 'shake-9', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'Vanilla Milkshake', description: 'ميلك شيك فانيليا.', price: 99, image: './images/milkshake-straw.jpg' },
  { id: 'shake-10', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'Lotus Milkshake', description: 'ميلك شيك لوتس.', price: 125, image: './images/milkshake-choc.jpg' },
  { id: 'shake-11', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'Pistachio Milkshake', description: 'ميلك شيك بستاشيو.', price: 125, image: './images/milkshake-choc.jpg' },
  { id: 'cock-1', category: 'cocktail', categoryLabel: 'الكوكتيل', name: 'Pina Colada', description: 'بينا كولادا منعش.', price: 65, image: './images/mocktails.jpg' },
  { id: 'cock-2', category: 'cocktail', categoryLabel: 'الكوكتيل', name: 'Pomegranate Guava', description: 'كوكتيل رمان وجوافة.', price: 70, image: './images/lemon-mint.jpg' },
  { id: 'cock-3', category: 'cocktail', categoryLabel: 'الكوكتيل', name: 'Kiwi Pineapple', description: 'كوكتيل كيوي وأناناس.', price: 99, image: './images/mango-juice.jpg' },
  { id: 'cock-4', category: 'cocktail', categoryLabel: 'الكوكتيل', name: 'Kiwi Mango', description: 'كوكتيل كيوي ومانجو.', price: 99, image: './images/mango-juice.jpg' },
  { id: 'cock-5', category: 'cocktail', categoryLabel: 'الكوكتيل', name: 'Avocado Banana', description: 'كوكتيل أفوكادو وموز.', price: 145, image: './images/avocado-smoothie.jpg' },
  { id: 'cock-6', category: 'cocktail', categoryLabel: 'الكوكتيل', name: 'Avocado With Nuts', description: 'أفوكادو بالمكسرات.', price: 145, image: './images/avocado-smoothie.jpg' },
  { id: 'cock-7', category: 'cocktail', categoryLabel: 'الكوكتيل', name: 'Mango Colada', description: 'مانجو كولادا.', price: 75, image: './images/mango-juice.jpg' },
  { id: 'smooth-1', category: 'smoothie', categoryLabel: 'السموزي', name: 'Blueberry Smoothie', description: 'سموزي توت أزرق.', price: 70, image: './images/mocktails.jpg' },
  { id: 'smooth-2', category: 'smoothie', categoryLabel: 'السموزي', name: 'Mango Peach Smoothie', description: 'سموزي مانجو وخوخ.', price: 80, image: './images/mango-juice.jpg' },
  { id: 'smooth-3', category: 'smoothie', categoryLabel: 'السموزي', name: 'Lemon Smoothie', description: 'سموزي ليمون.', price: 70, image: './images/lemon-mint.jpg' },
  { id: 'smooth-4', category: 'smoothie', categoryLabel: 'السموزي', name: 'Pineapple Smoothie', description: 'سموزي أناناس.', price: 70, image: './images/mango-juice.jpg' },
  { id: 'smooth-5', category: 'smoothie', categoryLabel: 'السموزي', name: 'Berry Cola Smoothie', description: 'سموزي بيري كولا.', price: 65, image: './images/mocktails.jpg' },
  { id: 'smooth-6', category: 'smoothie', categoryLabel: 'السموزي', name: 'Apple Smoothie', description: 'سموزي تفاح.', price: 70, image: './images/lemon-mint.jpg' },
  { id: 'hot-1', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Lipton Tea', description: 'شاي ليبتون ساخن.', price: 20, image: './images/tea-herbal.jpg' },
  { id: 'hot-2', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Ahmad Tea', description: 'شاي أحمد الكلاسيكي الساخن.', price: 25, image: './images/tea-herbal.jpg' },
  { id: 'hot-3', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Ahmad Tea Green Tea', description: 'شاي أخضر من أحمد تي.', price: 25, image: './images/tea-green.jpg' },
  { id: 'hot-4', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Ahmad Tea Fruit Tea', description: 'شاي فواكه من أحمد تي.', price: 35, image: './images/tea-herbal.jpg' },
  { id: 'hot-5', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Herbs', description: 'مشروب أعشاب دافئة.', price: 25, image: './images/tea-herbal.jpg' },
  { id: 'hot-6', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Herb Cocktail', description: 'كوكتيل أعشاب دافئة مميز.', price: 35, image: './images/tea-herbal.jpg' },
  { id: 'hot-7', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Vitamin C', description: 'مشروب فيتامين سي ساخن.', price: 50, image: './images/orange-juice.jpg' },
  { id: 'hot-8', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Turkish Coffee', description: 'قهوة تركي أصيلة.', price: 35, image: './images/cappuccino.jpg' },
  { id: 'hot-9', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'French Coffee', description: 'قهوة فرنسية ناعمة.', price: 45, image: './images/cappuccino.jpg' },
  { id: 'hot-10', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Lavazza Espresso', description: 'إسبريسو لافاتزا غني.', price: 45, image: './images/cappuccino.jpg' },
  { id: 'hot-11', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Macchiato', description: 'ماكياتو إسبريسو مع لمسة حليب.', price: 50, image: './images/latte-art.jpg' },
  { id: 'hot-12', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Cortado', description: 'كورتادو متوازن.', price: 55, image: './images/latte-art.jpg' },
  { id: 'hot-13', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Americano', description: 'أمريكانو كلاسيكي.', price: 55, image: './images/cappuccino.jpg' },
  { id: 'hot-14', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Hazelnut Coffee', description: 'قهوة بنكهة البندق.', price: 55, image: './images/cappuccino.jpg' },
  { id: 'hot-15', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Nutella Coffee', description: 'قهوة بالنوتيلا.', price: 55, image: './images/cappuccino.jpg' },
  { id: 'hot-16', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Lotus Coffee', description: 'قهوة ببسكويت اللوتس.', price: 55, image: './images/cappuccino.jpg' },
  { id: 'hot-17', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Latte', description: 'لاتيه كريمي ساخن.', price: 60, image: './images/latte-art.jpg' },
  { id: 'hot-18', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Nutella Hot Chocolate', description: 'هوت شوكليت بالنوتيلا.', price: 65, image: './images/cappuccino.jpg' },
  { id: 'hot-19', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Spanish Latte', description: 'سبانيش لاتيه غني.', price: 70, image: './images/latte-art.jpg' },
  { id: 'hot-20', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Pistachio Coffee', description: 'قهوة بالفستق.', price: 70, image: './images/cappuccino.jpg' },
  { id: 'hot-21', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Mocha', description: 'موكا بالشوكولاتة والإسبريسو.', price: 75, image: './images/latte-art.jpg' },
  { id: 'hot-22', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'White Mocha', description: 'وايت موكا بالشوكولاتة البيضاء.', price: 75, image: './images/latte-art.jpg' },
  { id: 'hot-23', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Caramel Macchiato', description: 'كراميل ماكياتو.', price: 75, image: './images/latte-art.jpg' },
  { id: 'hot-24', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Lotus Latte', description: 'لاتيه بنكهة اللوتس.', price: 75, image: './images/latte-art.jpg' },
  { id: 'hot-25', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'Pistachio Latte', description: 'لاتيه بالفستق.', price: 85, image: './images/latte-art.jpg' },
];

// قيم ومميزات قسم "من نحن" (بدون ادعاءات تاريخية أو جوائز وهمية)
export const ABOUT_PILLARS = [
  {
    title: 'جودة المكونات',
    description: 'نختار مكوناتنا الطازجة يومياً من خضروات ولحوم وتوابل أصيلة لنضمن مذاقاً غنياً في كل طبق.',
  },
  {
    title: 'تحضير طازج يومياً',
    description: 'كل وجبة تُحضّر عند الطلب باهتمام دقيق بالتفاصيل ودرجة التسوية المثالية.',
  },
  {
    title: 'أجواء دافئة وراقية',
    description: 'تصميم داخلي يجمع بين الفخامة والراحة ليمنحك جلسة مثالية للعائلات والأصدقاء.',
  },
  {
    title: 'رضا الضيوف أولاً',
    description: 'نحرص على تجربة خدمة سلسة وسريعة من لحظة التصفح والطلب وحتى الاستلام.',
  },
];

// فلاتر معرض الصور
export const GALLERY_CATEGORIES = [
  { id: 'all', label: 'الكل' },
  { id: 'place', label: 'أجواء المطعم' },
  { id: 'food', label: 'أطباق الطعام' },
  { id: 'grills', label: 'المشويات' },
  { id: 'desserts', label: 'الحلويات والمشروبات' },
];

// صور المعرض (قابلة للاستبدال بصور المطعم الحقيقية بسهولة من مجلد public/images)
export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    category: 'place',
    categoryLabel: 'من الداخل',
    title: 'الصالة الرئيسية وتفاصيل الإضاءة الدافئة',
    image: './images/interior-dining.jpg',
    span: 'lg:col-span-2',
  },
  {
    id: 'gal-2',
    category: 'place',
    categoryLabel: 'من الخارج',
    title: 'واجهة المطعم والمدخل المسائي المضاء',
    image: './images/exterior-facade.jpg',
  },
  {
    id: 'gal-3',
    category: 'food',
    categoryLabel: 'المائدة الشرقية',
    title: 'وليمة أطباق Java Zone المتنوعة',
    image: './images/hero-feast.jpg',
  },
  {
    id: 'gal-4',
    category: 'grills',
    categoryLabel: 'المشويات',
    title: 'مشويات على الفحم بطابع شرقي أصيل',
    image: './images/grills.jpg',
    span: 'lg:col-span-2',
  },
  {
    id: 'gal-5',
    category: 'food',
    categoryLabel: 'الأطباق الرئيسية',
    title: 'موزة ضاني مطهوة ببطء مع الأرز بالزعفران',
    image: './images/mains.jpg',
  },
  {
    id: 'gal-6',
    category: 'food',
    categoryLabel: 'المقبلات',
    title: 'تشكيلة مقبلات طازجة تُقدّم ببراعة',
    image: './images/appetizers.jpg',
  },
  {
    id: 'gal-7',
    category: 'desserts',
    categoryLabel: 'الحلويات',
    title: 'كنافة ذهبية بالفستق الحلبي الفاخر',
    image: './images/kunafa.jpg',
  },
  {
    id: 'gal-8',
    category: 'desserts',
    categoryLabel: 'الحلويات',
    title: 'بقلاوة محمصة بالمكسرات الشرقية',
    image: './images/baklava.jpg',
  },
  {
    id: 'gal-9',
    category: 'desserts',
    categoryLabel: 'المشروبات',
    title: 'ليمون بالنعناع مثلج على حجر داكن',
    image: './images/lemon-mint.jpg',
  },
];

// دالة مساعدة لتكوين رابط واتساب
export function buildWhatsAppUrl(message) {
  const cleanNumber = RESTAURANT_CONFIG.whatsappNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}
