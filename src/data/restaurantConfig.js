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
  { id: 'fries', label: 'قسم الفرايز' },
  { id: 'desserts', label: 'الحلويات والوافل' },
  { id: 'beefburger', label: 'بيف برجر' },
  { id: 'chickenburger', label: 'تشكن برجر ووجبات' },
  { id: 'sandwiches', label: 'ساندوتشات وكرواسون' },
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

  // قسم الفرايز (Fries Section)
  { id: 'fries-1', category: 'fries', categoryLabel: 'قسم الفرايز', name: 'تشيز فرايز (Cheese Fries)', description: 'بطاطس مقرمشة غرقانة بجبنة الشيدر الذائبة.', price: 75, image: './images/club-sandwich.jpg' },
  { id: 'fries-2', category: 'fries', categoryLabel: 'قسم الفرايز', name: 'فرايز سوبريم (Fries Supreme)', description: 'بطاطس مع قطعة بيكون، سموك هاوس، صوص بيج تيستي، باربكيو، وشيدر.', price: 95, image: './images/club-sandwich.jpg' },
  { id: 'fries-3', category: 'fries', categoryLabel: 'قسم الفرايز', name: 'فرايز تشكن سوبريم (Chicken Supreme Fries)', description: 'بطاطس مع قطع دجاج، بيكون، سموك هاوس، صوص بيج تيستي، باربكيو، وشيدر.', price: 135, image: './images/chicken-sandwich.jpg' },
  { id: 'fries-4', category: 'fries', categoryLabel: 'قسم الفرايز', name: 'باكت بطاطس (Packet of Potatoes)', description: 'بطاطس مقرمشة بدون إضافات.', price: 35, image: './images/club-sandwich.jpg' },
  { id: 'fries-5', category: 'fries', categoryLabel: 'قسم الفرايز', name: 'هالبينو فرايز (Jalapeno Fries)', description: 'بطاطس مع هالبينو، صوص بيج تيستي، شيدر، وباربكيو.', price: 80, image: './images/club-sandwich.jpg' },
  { id: 'fries-6', category: 'fries', categoryLabel: 'قسم الفرايز', name: 'فرايز جافا (Java Fries)', description: 'بطاطس غرقانة جبنة شيدر مع قطعة برجر وصوص بيج تيستي وباربكيو.', price: 145, image: './images/burger-dark.jpg' },

  // الحلويات والوافل والبان كيك (Desserts, Waffle & Pancake)
  { id: 'des-1', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'جافا كاب مانجو (Java Cup Mango)', description: 'جافا كاب غني بنكهة المانجو.', price: 125, image: './images/mango-juice.jpg' },
  { id: 'des-2', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'جافا كاب فراولة (Java Cup Strawberry)', description: 'جافا كاب غني بنكهة الفراولة.', price: 135, image: './images/milkshake-straw.jpg' },
  { id: 'des-3', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'جافا كاب بان كيك (Java Cup Pancake)', description: 'جافا كاب مع بان كيك وصوص البستاشيو.', price: 160, image: './images/lava-cake.jpg' },
  { id: 'des-4', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'جافا كاب وافل (Java Cup Waffle)', description: 'جافا كاب مع وافل واختيارك من الميلك شيك.', price: 175, image: './images/baklava.jpg' },
  { id: 'des-5', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'نيوتيلا وافل (Nutella Waffle)', description: 'وافل مقرمش مغطى بصوص النوتيلا.', price: 70, image: './images/lava-cake.jpg' },
  { id: 'des-6', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'لوتس وافل (Lotus Waffle)', description: 'وافل دافئ بصوص وبسكويت اللوتس.', price: 80, image: './images/kunafa.jpg' },
  { id: 'des-7', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'بيستاشيو وافل (Pistachio Waffle)', description: 'وافل دافئ بصوص البستاشيو الفاخر.', price: 85, image: './images/kunafa.jpg' },
  { id: 'des-8', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'جافا وافل (Java Waffle)', description: 'وافل جافا الخاص بالمكسرات والصوصات.', price: 90, image: './images/baklava.jpg' },
  { id: 'des-9', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'كراميل وافل (Caramel Waffle)', description: 'وافل دافئ بصوص الكراميل.', price: 65, image: './images/kunafa.jpg' },
  { id: 'des-10', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'شوكليت وافل (Chocolate Waffle)', description: 'وافل دافئ بصوص الشوكولاتة.', price: 65, image: './images/lava-cake.jpg' },
  { id: 'des-11', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'نيوتيلا بان كيك (Nutella Pancake)', description: 'بان كيك طري بصوص النوتيلا.', price: 70, image: './images/lava-cake.jpg' },
  { id: 'des-12', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'لوتس بان كيك (Lotus Pancake)', description: 'بان كيك طري بصوص اللوتس.', price: 80, image: './images/kunafa.jpg' },
  { id: 'des-13', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'توست بان كيك (Toast Pancake)', description: 'توست بان كيك مميز.', price: 85, image: './images/baklava.jpg' },
  { id: 'des-14', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'بيستاشيو بان كيك (Pistachio Pancake)', description: 'بان كيك بصوص البستاشيو.', price: 85, image: './images/kunafa.jpg' },
  { id: 'des-15', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'جافا بان كيك (Java Pancake)', description: 'بان كيك جافا الخاص.', price: 90, image: './images/lava-cake.jpg' },
  { id: 'des-16', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'تشيز مادنس كراميل (Cheese Madness Caramel)', description: 'تشيز كيك مثلج بصوص الكراميل.', price: 120, image: './images/kunafa.jpg' },
  { id: 'des-17', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'تشيز مادنس بلوبيري (Cheese Madness Blueberry)', description: 'تشيز كيك مثلج بصوص التوت الأزرق.', price: 120, image: './images/mocktails.jpg' },
  { id: 'des-18', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'تشيز مادنس فراولة (Cheese Madness Strawberry)', description: 'تشيز كيك مثلج بصوص الفراولة.', price: 120, image: './images/milkshake-straw.jpg' },
  { id: 'des-19', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'تشيز مادنس نيوتيلا (Cheese Madness Nutella)', description: 'تشيز كيك مثلج بصوص النوتيلا.', price: 120, image: './images/lava-cake.jpg' },
  { id: 'des-20', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'تشيز مادنس لوتس (Cheese Madness Lotus)', description: 'تشيز كيك مثلج بصوص اللوتس.', price: 120, image: './images/kunafa.jpg' },
  { id: 'des-21', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'آيس كريم موفنبيك (Movenpick Ice Cream)', description: 'آيس كريم موفنبيك الفاخر.', price: 50, image: './images/milkshake-straw.jpg' },

  // بيف برجر (Burger Beef)
  { id: 'beef-1', category: 'beefburger', categoryLabel: 'بيف برجر', name: 'بيف & تشيكن (Beef & Chicken)', description: 'صوص بيج تيستي، خس، طماطم، خيار مخلل، بصل، قطعة برجر، صوص باربكيو، فراخ، صوص شيدر.', price: 240, image: './images/burger-dark.jpg' },
  { id: 'beef-2', category: 'beefburger', categoryLabel: 'بيف برجر', name: 'برجر إكس إيربن (Burger X Urban)', description: 'صوص بيج تيستي، خس، طماطم، خيار مخلل، بصل مكرمل، قطعة برجر، حلقات بصل، قطعة بيكون، باربكيو، صوص شيدر (دبل 255 ج.م).', price: 195, image: './images/burger-charcoal.jpg' },
  { id: 'beef-3', category: 'beefburger', categoryLabel: 'بيف برجر', name: 'برجر جافا (Burger Java)', description: 'صوص بيج تيستي، قطعة بيف، لحمة ستيك، سجق، موتزاريلا ستيك، صوص باربكيو، صوص شيدر (دبل 305 ج.م).', price: 255, image: './images/burger-dark.jpg' },
  { id: 'beef-4', category: 'beefburger', categoryLabel: 'بيف برجر', name: 'أوريجينال برجر (Original Burger)', description: 'صوص بيج تيستي، خس، طماطم، خيار مخلل، بصل، قطعة برجر، صوص شيدر (دبل 205 ج.م).', price: 145, image: './images/burger-dark.jpg' },
  { id: 'beef-5', category: 'beefburger', categoryLabel: 'بيف برجر', name: 'بيف بيكون برجر (Beef Bacon Burger)', description: 'صوص بيج تيستي، خس، طماطم، خيار مخلل، بصل، قطعة برجر، قطعة بيكون، صوص شيدر، باربكيو صوص (دبل 230 ج.م).', price: 175, image: './images/burger-charcoal.jpg' },
  { id: 'beef-6', category: 'beefburger', categoryLabel: 'بيف برجر', name: 'تشيز لافرز برجر (Cheese Lovers Burger)', description: 'صوص بيج تيستي، خس، طماطم، خيار مخلل، بصل، قطعة برجر، غرقان صوص شيدر (دبل 230 ج.م).', price: 170, image: './images/burger-dark.jpg' },
  { id: 'beef-7', category: 'beefburger', categoryLabel: 'بيف برجر', name: 'سموك هاوس برجر (Smoke House Burger)', description: 'صوص بيج تيستي، خس، طماطم، خيار مخلل، بصل، قطعة برجر، قطعة سموك هاوس، صوص شيدر، باربكيو صوص (دبل 230 ج.م).', price: 175, image: './images/burger-charcoal.jpg' },

  // تشكن برجر ووجبات جافا (Burger Chicken & Meals)
  { id: 'chk-1', category: 'chickenburger', categoryLabel: 'تشكن برجر ووجبات', name: 'تشيكن أوريجينال (Chicken Original)', description: 'صوص مايونيز، خس، طماطم، خيار مخلل، فراخ، صوص بيج تيستي، صوص شيدر.', price: 145, image: './images/chicken-sandwich.jpg' },
  { id: 'chk-2', category: 'chickenburger', categoryLabel: 'تشكن برجر ووجبات', name: 'تشيكن بيكون برجر (Chicken Bacon Burger)', description: 'صوص مايونيز، خس، طماطم، خيار مخلل، فراخ، قطعة بيكون، صوص باربكيو، صوص بيج تيستي، صوص شيدر (دبل 225 ج.م).', price: 175, image: './images/chicken-sandwich.jpg' },
  { id: 'chk-3', category: 'chickenburger', categoryLabel: 'تشكن برجر ووجبات', name: 'تشيكن تشيز لافرز (Chicken Cheese Lovers)', description: 'صوص مايونيز، خس، طماطم، خيار مخلل، فراخ، صوص بيج تيستي، غرقان صوص شيدر (دبل 225 ج.م).', price: 165, image: './images/chicken-sandwich.jpg' },
  { id: 'chk-4', category: 'chickenburger', categoryLabel: 'تشكن برجر ووجبات', name: 'تشيكن موتزاريلا (Chicken Mozzarella)', description: 'صوص مايونيز، خس، طماطم، خيار مخلل، فراخ، 2 قطعة موتزاريلا ستيك، صوص بيج تيستي، صوص شيدر (دبل 225 ج.م).', price: 175, image: './images/chicken-sandwich.jpg' },
  { id: 'chk-5', category: 'chickenburger', categoryLabel: 'تشكن برجر ووجبات', name: 'تشيكن رابس (Chicken Wraps Burger)', description: 'صدور دجاج مقرمشة، البيكون البقري، المشروم السوتيه، صوص الشيدر (دبل 240 ج.م).', price: 185, image: './images/shawarma.jpg' },
  { id: 'chk-6', category: 'chickenburger', categoryLabel: 'تشكن برجر ووجبات', name: 'وجبة استربس 3 قطع (Strips Meal)', description: 'صوص مايونيز، صوص بيج تيستي، صوص شيدر، بطاطس، رغيف عيش.', price: 145, image: './images/chicken-plate.jpg' },
  { id: 'chk-7', category: 'chickenburger', categoryLabel: 'تشكن برجر ووجبات', name: 'صينية جافا - تكفي 8 أفراد (Java Tray)', description: 'برجر، بطاطس، عيش رول، صوصات، خضار — تكفي 8 أفراد.', price: 800, image: './images/grill-platter.jpg' },

  // ساندوتشات وكرواسون (Sandwiches & Croissant)
  { id: 'sand-1', category: 'sandwiches', categoryLabel: 'ساندوتشات وكرواسون', name: 'كلاسيك كرواسون (Classic Croissant)', description: 'كرواسون، جبن الشيدر، خس، جبن كريمي، جرجير.', price: 85, image: './images/club-sandwich.jpg' },
  { id: 'sand-2', category: 'sandwiches', categoryLabel: 'ساندوتشات وكرواسون', name: 'كلوب ساندوتش (Club Sandwich)', description: 'توست، التيركي المدخن، جبن الشيدر، جبن كريمي، شرائح خس، شرائح طماطم، شريحة من صدور الدجاج.', price: 110, image: './images/club-sandwich.jpg' },
  { id: 'sand-3', category: 'sandwiches', categoryLabel: 'ساندوتشات وكرواسون', name: 'فورماجيو (Formaggio)', description: 'ميكس جبن، زيتون مخلل، بيكون، تركي مدخن، خس.', price: 105, image: './images/shawarma.jpg' },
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
