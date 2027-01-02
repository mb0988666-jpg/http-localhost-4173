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
  { id: 'hot-26', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'هوت سايدر', description: 'هوت سايدر دافئ.', price: 40, image: './images/tea-herbal.jpg' },
  { id: 'hot-27', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'ريد بول إسبريسو', description: 'ريد بول مع شوت إسبريسو.', price: 120, image: './images/cappuccino.jpg' },
  { id: 'hot-28', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'كابتشينو', description: 'كابتشينو برغوة غنية.', price: 70, image: './images/latte-art.jpg' },
  { id: 'hot-29', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'نسكافيه بلاك', description: 'نسكافيه بلاك.', price: 45, image: './images/cappuccino.jpg' },
  { id: 'hot-30', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'جافا كابتشينو', description: 'جافا كابتشينو مميز.', price: 85, image: './images/latte-art.jpg' },
  { id: 'hot-31', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'نسكافيه بالحليب', description: 'نسكافيه بالحليب.', price: 55, image: './images/cappuccino.jpg' },
  { id: 'juice-1', category: 'juices', categoryLabel: 'العصائر', name: 'عصير ليمون', description: 'عصير ليمون طازج.', price: 45, image: './images/lemon-mint.jpg' },
  { id: 'juice-2', category: 'juices', categoryLabel: 'العصائر', name: 'موز بالحليب', description: 'موز بالحليب طازج.', price: 50, image: './images/orange-juice.jpg' },
  { id: 'juice-3', category: 'juices', categoryLabel: 'العصائر', name: 'ليمون بالنعناع', description: 'ليمون بالنعناع الطازج.', price: 50, image: './images/lemon-mint.jpg' },
  { id: 'juice-4', category: 'juices', categoryLabel: 'العصائر', name: 'عصير فراولة', description: 'عصير فراولة طازج.', price: 70, image: './images/mocktails.jpg' },
  { id: 'juice-5', category: 'juices', categoryLabel: 'العصائر', name: 'عصير بطيخ', description: 'عصير بطيخ منعش.', price: 55, image: './images/mocktails.jpg' },
  { id: 'juice-6', category: 'juices', categoryLabel: 'العصائر', name: 'فراولة بالحليب', description: 'فراولة بالحليب.', price: 80, image: './images/mocktails.jpg' },
  { id: 'juice-7', category: 'juices', categoryLabel: 'العصائر', name: 'عصير خوخ', description: 'عصير خوخ طازج.', price: 70, image: './images/mango-juice.jpg' },
  { id: 'juice-8', category: 'juices', categoryLabel: 'العصائر', name: 'عصير جوافة', description: 'عصير جوافة طازج.', price: 50, image: './images/lemon-mint.jpg' },
  { id: 'juice-9', category: 'juices', categoryLabel: 'العصائر', name: 'عصير كيوي', description: 'عصير كيوي طازج.', price: 95, image: './images/lemon-mint.jpg' },
  { id: 'juice-10', category: 'juices', categoryLabel: 'العصائر', name: 'بطيخ بالنعناع', description: 'بطيخ بالنعناع المنعش.', price: 60, image: './images/mocktails.jpg' },
  { id: 'juice-11', category: 'juices', categoryLabel: 'العصائر', name: 'جوافة بالحليب', description: 'جوافة بالحليب.', price: 60, image: './images/lemon-mint.jpg' },
  { id: 'juice-12', category: 'juices', categoryLabel: 'العصائر', name: 'عصير مانجو', description: 'عصير مانجو طازج.', price: 70, image: './images/mango-juice.jpg' },
  { id: 'juice-13', category: 'juices', categoryLabel: 'العصائر', name: 'عصير رمان', description: 'عصير رمان طازج.', price: 50, image: './images/mocktails.jpg' },
  { id: 'juice-14', category: 'juices', categoryLabel: 'العصائر', name: 'عصير أفوكادو', description: 'عصير أفوكادو طازج.', price: 130, image: './images/avocado-smoothie.jpg' },
  { id: 'ice-1', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'فرابتشينو كلاسيك', description: 'فرابتشينو كلاسيك مثلج.', price: 95, image: './images/frappe.jpg' },
  { id: 'ice-2', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'فرابتشينو شوكولاتة', description: 'فرابتشينو شوكولاتة مثلج.', price: 95, image: './images/frappe.jpg' },
  { id: 'ice-3', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'فرابتشينو كراميل', description: 'فرابتشينو كراميل مثلج.', price: 95, image: './images/frappe.jpg' },
  { id: 'ice-4', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'آيس موكا / آيس وايت', description: 'آيس موكا / آيس وايت موكا.', price: 70, image: './images/iced-latte.jpg' },
  { id: 'ice-5', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'شوكولاتة موكا مثلجة', description: 'شوكولاتة موكا مثلجة.', price: 75, image: './images/latte-art.jpg' },
  { id: 'ice-6', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'آيس بستاشيو لاتيه', description: 'آيس بستاشيو لاتيه.', price: 60, image: './images/iced-latte.jpg' },
  { id: 'ice-7', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'آيس لوتس لاتيه', description: 'آيس لوتس لاتيه.', price: 80, image: './images/iced-latte.jpg' },
  { id: 'ice-8', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'آيس سبانيش لاتيه', description: 'آيس سبانيش لاتيه.', price: 85, image: './images/iced-latte.jpg' },
  { id: 'ice-9', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'آيس أمريكانو', description: 'آيس أمريكانو.', price: 65, image: './images/iced-latte.jpg' },
  { id: 'ice-10', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'آيس كابتشينو', description: 'آيس كابتشينو.', price: 65, image: './images/iced-latte.jpg' },
  { id: 'ice-11', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'فرابيه كلاسيك', description: 'فرابيه كلاسيك.', price: 65, image: './images/frappe.jpg' },
  { id: 'ice-12', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'فرابيه نوتيلا', description: 'فرابيه نوتيلا.', price: 75, image: './images/frappe.jpg' },
  { id: 'ice-13', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'فرابيه شوكولاتة', description: 'فرابيه شوكولاتة.', price: 75, image: './images/frappe.jpg' },
  { id: 'ice-14', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'فرابيه كراميل', description: 'فرابيه كراميل.', price: 75, image: './images/frappe.jpg' },
  { id: 'ice-15', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'فرابيه موكا', description: 'فرابيه موكا.', price: 75, image: './images/frappe.jpg' },
  { id: 'ice-16', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'فرابيه لوتس', description: 'فرابيه لوتس.', price: 75, image: './images/frappe.jpg' },
  { id: 'ice-17', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'فرابيه بستاشيو', description: 'فرابيه بستاشيو.', price: 85, image: './images/frappe.jpg' },
  { id: 'ice-18', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'فرابيه أوريو', description: 'فرابيه أوريو.', price: 80, image: './images/frappe.jpg' },
  { id: 'ice-19', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'آيس ماتشا لاتيه', description: 'آيس ماتشا لاتيه.', price: 85, image: './images/tea-green.jpg' },
  { id: 'ice-20', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'آيس كوفي بوبا', description: 'آيس كوفي بوبا.', price: 95, image: './images/iced-latte.jpg' },
  { id: 'ice-21', category: 'icedrinks', categoryLabel: 'المشروبات المثلجة', name: 'آيس كوفي', description: 'آيس كوفي.', price: 70, image: './images/iced-latte.jpg' },
  { id: 'slush-1', category: 'slush', categoryLabel: 'السلاش', name: 'صن شاين سلاش', description: 'صن شاين سلاش.', price: 80, image: './images/mocktails.jpg' },
  { id: 'slush-2', category: 'slush', categoryLabel: 'السلاش', name: 'صن رايز سلاش', description: 'صن رايز سلاش.', price: 80, image: './images/mocktails.jpg' },
  { id: 'slush-3', category: 'slush', categoryLabel: 'السلاش', name: 'فليفور سلاش', description: 'فليفور سلاش.', price: 80, image: './images/mocktails.jpg' },
  { id: 'slush-4', category: 'slush', categoryLabel: 'السلاش', name: 'بلو سكاي سلاش', description: 'بلو سكاي سلاش.', price: 80, image: './images/mocktails.jpg' },
  { id: 'slush-5', category: 'slush', categoryLabel: 'السلاش', name: 'بلو ريد صودا سلاش', description: 'بلو ريد صودا سلاش.', price: 99, image: './images/mocktails.jpg' },
  { id: 'slush-6', category: 'slush', categoryLabel: 'السلاش', name: 'ريفولوشن سلاش', description: 'ريفولوشن سلاش.', price: 135, image: './images/mocktails.jpg' },
  { id: 'slush-7', category: 'slush', categoryLabel: 'السلاش', name: 'باشن ستروبيري', description: 'باشن ستروبيري سلاش.', price: 99, image: './images/mocktails.jpg' },
  { id: 'slush-8', category: 'slush', categoryLabel: 'السلاش', name: 'باشن كيوي سلاش', description: 'باشن كيوي سلاش.', price: 99, image: './images/lemon-mint.jpg' },
  { id: 'shake-1', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'ميلك شيك بوبا', description: 'ميلك شيك بوبا.', price: 160, image: './images/milkshake-straw.jpg' },
  { id: 'shake-2', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'ميلك شيك أوريو', description: 'ميلك شيك أوريو.', price: 125, image: './images/milkshake-choc.jpg' },
  { id: 'shake-3', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'ميلك شيك مانجو خوخ', description: 'ميلك شيك مانجو خوخ.', price: 125, image: './images/milkshake-choc.jpg' },
  { id: 'shake-4', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'كرانشي ميلك شيك', description: 'كرانشي ميلك شيك.', price: 160, image: './images/milkshake-choc.jpg' },
  { id: 'shake-5', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'آيس بليند ميلك شيك', description: 'آيس بليند ميلك شيك.', price: 165, image: './images/iced-latte.jpg' },
  { id: 'shake-6', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'ميلك شيك شوكولاتة', description: 'ميلك شيك شوكولاتة.', price: 125, image: './images/milkshake-choc.jpg' },
  { id: 'shake-7', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'ميلك شيك مانجو', description: 'ميلك شيك مانجو.', price: 125, image: './images/milkshake-choc.jpg' },
  { id: 'shake-8', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'ميلك شيك فراولة', description: 'ميلك شيك فراولة.', price: 125, image: './images/milkshake-straw.jpg' },
  { id: 'shake-9', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'ميلك شيك فانيليا', description: 'ميلك شيك فانيليا.', price: 99, image: './images/milkshake-straw.jpg' },
  { id: 'shake-10', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'ميلك شيك لوتس', description: 'ميلك شيك لوتس.', price: 125, image: './images/milkshake-choc.jpg' },
  { id: 'shake-11', category: 'milkshake', categoryLabel: 'الميلك شيك', name: 'ميلك شيك بستاشيو', description: 'ميلك شيك بستاشيو.', price: 125, image: './images/milkshake-choc.jpg' },
  { id: 'cock-1', category: 'cocktail', categoryLabel: 'الكوكتيل', name: 'بينا كولادا', description: 'بينا كولادا منعش.', price: 65, image: './images/mocktails.jpg' },
  { id: 'cock-2', category: 'cocktail', categoryLabel: 'الكوكتيل', name: 'رمان وجوافة', description: 'كوكتيل رمان وجوافة.', price: 70, image: './images/lemon-mint.jpg' },
  { id: 'cock-3', category: 'cocktail', categoryLabel: 'الكوكتيل', name: 'كيوي وأناناس', description: 'كوكتيل كيوي وأناناس.', price: 99, image: './images/mango-juice.jpg' },
  { id: 'cock-4', category: 'cocktail', categoryLabel: 'الكوكتيل', name: 'كيوي ومانجو', description: 'كوكتيل كيوي ومانجو.', price: 99, image: './images/mango-juice.jpg' },
  { id: 'cock-5', category: 'cocktail', categoryLabel: 'الكوكتيل', name: 'أفوكادو وموز', description: 'كوكتيل أفوكادو وموز.', price: 145, image: './images/avocado-smoothie.jpg' },
  { id: 'cock-6', category: 'cocktail', categoryLabel: 'الكوكتيل', name: 'أفوكادو بالمكسرات', description: 'أفوكادو بالمكسرات.', price: 145, image: './images/avocado-smoothie.jpg' },
  { id: 'cock-7', category: 'cocktail', categoryLabel: 'الكوكتيل', name: 'مانجو كولادا', description: 'مانجو كولادا.', price: 75, image: './images/mango-juice.jpg' },
  { id: 'smooth-1', category: 'smoothie', categoryLabel: 'السموزي', name: 'سموزي توت أزرق', description: 'سموزي توت أزرق.', price: 70, image: './images/mocktails.jpg' },
  { id: 'smooth-2', category: 'smoothie', categoryLabel: 'السموزي', name: 'سموزي مانجو وخوخ', description: 'سموزي مانجو وخوخ.', price: 80, image: './images/mango-juice.jpg' },
  { id: 'smooth-3', category: 'smoothie', categoryLabel: 'السموزي', name: 'سموزي ليمون', description: 'سموزي ليمون.', price: 70, image: './images/lemon-mint.jpg' },
  { id: 'smooth-4', category: 'smoothie', categoryLabel: 'السموزي', name: 'سموزي أناناس', description: 'سموزي أناناس.', price: 70, image: './images/mango-juice.jpg' },
  { id: 'smooth-5', category: 'smoothie', categoryLabel: 'السموزي', name: 'سموزي بيري كولا', description: 'سموزي بيري كولا.', price: 65, image: './images/mocktails.jpg' },
  { id: 'smooth-6', category: 'smoothie', categoryLabel: 'السموزي', name: 'سموزي تفاح', description: 'سموزي تفاح.', price: 70, image: './images/lemon-mint.jpg' },
  { id: 'hot-1', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'شاي ليبتون', description: 'شاي ليبتون ساخن.', price: 20, image: './images/tea-herbal.jpg' },
  { id: 'hot-2', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'شاي أحمد', description: 'شاي أحمد الكلاسيكي الساخن.', price: 25, image: './images/tea-herbal.jpg' },
  { id: 'hot-3', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'شاي أخضر أحمد تي', description: 'شاي أخضر من أحمد تي.', price: 25, image: './images/tea-green.jpg' },
  { id: 'hot-4', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'شاي فواكه أحمد تي', description: 'شاي فواكه من أحمد تي.', price: 35, image: './images/tea-herbal.jpg' },
  { id: 'hot-5', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'أعشاب دافئة', description: 'مشروب أعشاب دافئة.', price: 25, image: './images/tea-herbal.jpg' },
  { id: 'hot-6', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'كوكتيل أعشاب', description: 'كوكتيل أعشاب دافئة مميز.', price: 35, image: './images/tea-herbal.jpg' },
  { id: 'hot-7', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'فيتامين سي ساخن', description: 'مشروب فيتامين سي ساخن.', price: 50, image: './images/orange-juice.jpg' },
  { id: 'hot-8', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'قهوة تركي', description: 'قهوة تركي أصيلة.', price: 35, image: './images/cappuccino.jpg' },
  { id: 'hot-9', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'قهوة فرنسية', description: 'قهوة فرنسية ناعمة.', price: 45, image: './images/cappuccino.jpg' },
  { id: 'hot-10', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'إسبريسو لافاتزا', description: 'إسبريسو لافاتزا غني.', price: 45, image: './images/cappuccino.jpg' },
  { id: 'hot-11', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'ماكياتو', description: 'ماكياتو إسبريسو مع لمسة حليب.', price: 50, image: './images/latte-art.jpg' },
  { id: 'hot-12', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'كورتادو', description: 'كورتادو متوازن.', price: 55, image: './images/latte-art.jpg' },
  { id: 'hot-13', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'أمريكانو', description: 'أمريكانو كلاسيكي.', price: 55, image: './images/cappuccino.jpg' },
  { id: 'hot-14', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'قهوة بالبندق', description: 'قهوة بنكهة البندق.', price: 55, image: './images/cappuccino.jpg' },
  { id: 'hot-15', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'قهوة بالنوتيلا', description: 'قهوة بالنوتيلا.', price: 55, image: './images/cappuccino.jpg' },
  { id: 'hot-16', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'قهوة باللوتس', description: 'قهوة ببسكويت اللوتس.', price: 55, image: './images/cappuccino.jpg' },
  { id: 'hot-17', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'لاتيه', description: 'لاتيه كريمي ساخن.', price: 60, image: './images/latte-art.jpg' },
  { id: 'hot-18', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'هوت شوكليت نوتيلا', description: 'هوت شوكليت بالنوتيلا.', price: 65, image: './images/cappuccino.jpg' },
  { id: 'hot-19', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'سبانيش لاتيه', description: 'سبانيش لاتيه غني.', price: 70, image: './images/latte-art.jpg' },
  { id: 'hot-20', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'قهوة بالفستق', description: 'قهوة بالفستق.', price: 70, image: './images/cappuccino.jpg' },
  { id: 'hot-21', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'موكا', description: 'موكا بالشوكولاتة والإسبريسو.', price: 75, image: './images/latte-art.jpg' },
  { id: 'hot-22', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'وايت موكا', description: 'وايت موكا بالشوكولاتة البيضاء.', price: 75, image: './images/latte-art.jpg' },
  { id: 'hot-23', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'كراميل ماكياتو', description: 'كراميل ماكياتو.', price: 75, image: './images/latte-art.jpg' },
  { id: 'hot-24', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'لوتس لاتيه', description: 'لاتيه بنكهة اللوتس.', price: 75, image: './images/latte-art.jpg' },
  { id: 'hot-25', category: 'hotdrinks', categoryLabel: 'المشروبات الساخنة', name: 'بستاشيو لاتيه', description: 'لاتيه بالفستق.', price: 85, image: './images/latte-art.jpg' },

  // قسم الفرايز (Fries Section)
  { id: 'fries-1', category: 'fries', categoryLabel: 'قسم الفرايز', name: 'تشيز فرايز', description: 'بطاطس مقرمشة غرقانة بجبنة الشيدر الذائبة.', price: 75, image: './images/cheese-fries.jpg' },
  { id: 'fries-2', category: 'fries', categoryLabel: 'قسم الفرايز', name: 'فرايز سوبريم', description: 'بطاطس مع قطعة بيكون، سموك هاوس، صوص بيج تيستي، باربكيو، وشيدر.', price: 95, image: './images/fries-supreme.jpg' },
  { id: 'fries-3', category: 'fries', categoryLabel: 'قسم الفرايز', name: 'فرايز تشكن سوبريم', description: 'بطاطس مع قطع دجاج، بيكون، سموك هاوس، صوص بيج تيستي، باربكيو، وشيدر.', price: 135, image: './images/fries-supreme.jpg' },
  { id: 'fries-4', category: 'fries', categoryLabel: 'قسم الفرايز', name: 'باكت بطاطس', description: 'بطاطس مقرمشة بدون إضافات.', price: 35, image: './images/fries-plain.jpg' },
  { id: 'fries-5', category: 'fries', categoryLabel: 'قسم الفرايز', name: 'هالبينو فرايز', description: 'بطاطس مع هالبينو، صوص بيج تيستي، شيدر، وباربكيو.', price: 80, image: './images/jalapeno-fries.jpg' },
  { id: 'fries-6', category: 'fries', categoryLabel: 'قسم الفرايز', name: 'فرايز جافا', description: 'بطاطس غرقانة جبنة شيدر مع قطعة برجر وصوص بيج تيستي وباربكيو.', price: 145, image: './images/cheese-fries.jpg' },

  // الحلويات والوافل والبان كيك (Desserts, Waffle & Pancake)
  { id: 'des-1', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'جافا كاب مانجو', description: 'جافا كاب غني بنكهة المانجو.', price: 125, image: './images/mango-juice.jpg' },
  { id: 'des-2', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'جافا كاب فراولة', description: 'جافا كاب غني بنكهة الفراولة.', price: 135, image: './images/milkshake-straw.jpg' },
  { id: 'des-3', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'جافا كاب بان كيك', description: 'جافا كاب مع بان كيك وصوص البستاشيو.', price: 160, image: './images/pancake-choc.jpg' },
  { id: 'des-4', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'جافا كاب وافل', description: 'جافا كاب مع وافل واختيارك من الميلك شيك.', price: 175, image: './images/waffle-choc.jpg' },
  { id: 'des-5', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'نيوتيلا وافل', description: 'وافل مقرمش مغطى بصوص النوتيلا.', price: 70, image: './images/waffle-choc.jpg' },
  { id: 'des-6', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'لوتس وافل', description: 'وافل دافئ بصوص وبسكويت اللوتس.', price: 80, image: './images/waffle-caramel.jpg' },
  { id: 'des-7', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'بيستاشيو وافل', description: 'وافل دافئ بصوص البستاشيو الفاخر.', price: 85, image: './images/waffle-caramel.jpg' },
  { id: 'des-8', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'جافا وافل', description: 'وافل جافا الخاص بالمكسرات والصوصات.', price: 90, image: './images/waffle-choc.jpg' },
  { id: 'des-9', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'كراميل وافل', description: 'وافل دافئ بصوص الكراميل.', price: 65, image: './images/waffle-caramel.jpg' },
  { id: 'des-10', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'شوكليت وافل', description: 'وافل دافئ بصوص الشوكولاتة.', price: 65, image: './images/waffle-choc.jpg' },
  { id: 'des-11', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'نيوتيلا بان كيك', description: 'بان كيك طري بصوص النوتيلا.', price: 70, image: './images/pancake-choc.jpg' },
  { id: 'des-12', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'لوتس بان كيك', description: 'بان كيك طري بصوص اللوتس.', price: 80, image: './images/pancake-berry.jpg' },
  { id: 'des-13', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'توست بان كيك', description: 'توست بان كيك مميز.', price: 85, image: './images/pancake-berry.jpg' },
  { id: 'des-14', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'بيستاشيو بان كيك', description: 'بان كيك بصوص البستاشيو.', price: 85, image: './images/pancake-choc.jpg' },
  { id: 'des-15', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'جافا بان كيك', description: 'بان كيك جافا الخاص.', price: 90, image: './images/pancake-choc.jpg' },
  { id: 'des-16', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'تشيز مادنس كراميل', description: 'تشيز كيك مثلج بصوص الكراميل.', price: 120, image: './images/cheesecake.jpg' },
  { id: 'des-17', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'تشيز مادنس بلوبيري', description: 'تشيز كيك مثلج بصوص التوت الأزرق.', price: 120, image: './images/cheesecake.jpg' },
  { id: 'des-18', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'تشيز مادنس فراولة', description: 'تشيز كيك مثلج بصوص الفراولة.', price: 120, image: './images/cheesecake.jpg' },
  { id: 'des-19', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'تشيز مادنس نيوتيلا', description: 'تشيز كيك مثلج بصوص النوتيلا.', price: 120, image: './images/cheesecake.jpg' },
  { id: 'des-20', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'تشيز مادنس لوتس', description: 'تشيز كيك مثلج بصوص اللوتس.', price: 120, image: './images/cheesecake.jpg' },
  { id: 'des-21', category: 'desserts', categoryLabel: 'الحلويات والوافل', name: 'آيس كريم موفنبيك', description: 'آيس كريم موفنبيك الفاخر.', price: 50, image: './images/ice-cream.jpg' },

  // بيف برجر (Burger Beef)
  { id: 'beef-1', category: 'beefburger', categoryLabel: 'بيف برجر', name: 'بيف & تشيكن', description: 'صوص بيج تيستي، خس، طماطم، خيار مخلل، بصل، قطعة برجر، صوص باربكيو، فراخ، صوص شيدر.', price: 240, image: './images/burger-dark.jpg' },
  { id: 'beef-2', category: 'beefburger', categoryLabel: 'بيف برجر', name: 'برجر إكس إيربن', description: 'صوص بيج تيستي، خس، طماطم، خيار مخلل، بصل مكرمل، قطعة برجر، حلقات بصل، قطعة بيكون، باربكيو، صوص شيدر (دبل 255 ج.م).', price: 195, image: './images/burger-charcoal.jpg' },
  { id: 'beef-3', category: 'beefburger', categoryLabel: 'بيف برجر', name: 'برجر جافا', description: 'صوص بيج تيستي، قطعة بيف، لحمة ستيك، سجق، موتزاريلا ستيك، صوص باربكيو، صوص شيدر (دبل 305 ج.م).', price: 255, image: './images/burger-dark.jpg' },
  { id: 'beef-4', category: 'beefburger', categoryLabel: 'بيف برجر', name: 'أوريجينال برجر', description: 'صوص بيج تيستي، خس، طماطم، خيار مخلل، بصل، قطعة برجر، صوص شيدر (دبل 205 ج.م).', price: 145, image: './images/burger-dark.jpg' },
  { id: 'beef-5', category: 'beefburger', categoryLabel: 'بيف برجر', name: 'بيف بيكون برجر', description: 'صوص بيج تيستي، خس، طماطم، خيار مخلل، بصل، قطعة برجر، قطعة بيكون، صوص شيدر، باربكيو صوص (دبل 230 ج.م).', price: 175, image: './images/burger-charcoal.jpg' },
  { id: 'beef-6', category: 'beefburger', categoryLabel: 'بيف برجر', name: 'تشيز لافرز برجر', description: 'صوص بيج تيستي، خس، طماطم، خيار مخلل، بصل، قطعة برجر، غرقان صوص شيدر (دبل 230 ج.م).', price: 170, image: './images/burger-dark.jpg' },
  { id: 'beef-7', category: 'beefburger', categoryLabel: 'بيف برجر', name: 'سموك هاوس برجر', description: 'صوص بيج تيستي، خس، طماطم، خيار مخلل، بصل، قطعة برجر، قطعة سموك هاوس، صوص شيدر، باربكيو صوص (دبل 230 ج.م).', price: 175, image: './images/burger-charcoal.jpg' },

  // تشكن برجر ووجبات جافا (Burger Chicken & Meals)
  { id: 'chk-1', category: 'chickenburger', categoryLabel: 'تشكن برجر ووجبات', name: 'تشيكن أوريجينال', description: 'صوص مايونيز، خس، طماطم، خيار مخلل، فراخ، صوص بيج تيستي، صوص شيدر.', price: 145, image: './images/chicken-sandwich.jpg' },
  { id: 'chk-2', category: 'chickenburger', categoryLabel: 'تشكن برجر ووجبات', name: 'تشيكن بيكون برجر', description: 'صوص مايونيز، خس، طماطم، خيار مخلل، فراخ، قطعة بيكون، صوص باربكيو، صوص بيج تيستي، صوص شيدر (دبل 225 ج.م).', price: 175, image: './images/chicken-sandwich.jpg' },
  { id: 'chk-3', category: 'chickenburger', categoryLabel: 'تشكن برجر ووجبات', name: 'تشيكن تشيز لافرز', description: 'صوص مايونيز، خس، طماطم، خيار مخلل، فراخ، صوص بيج تيستي، غرقان صوص شيدر (دبل 225 ج.م).', price: 165, image: './images/chicken-sandwich.jpg' },
  { id: 'chk-4', category: 'chickenburger', categoryLabel: 'تشكن برجر ووجبات', name: 'تشيكن موتزاريلا', description: 'صوص مايونيز، خس، طماطم، خيار مخلل، فراخ، 2 قطعة موتزاريلا ستيك، صوص بيج تيستي، صوص شيدر (دبل 225 ج.م).', price: 175, image: './images/chicken-sandwich.jpg' },
  { id: 'chk-5', category: 'chickenburger', categoryLabel: 'تشكن برجر ووجبات', name: 'تشيكن رابس', description: 'صدور دجاج مقرمشة، البيكون البقري، المشروم السوتيه، صوص الشيدر (دبل 240 ج.م).', price: 185, image: './images/shawarma.jpg' },
  { id: 'chk-6', category: 'chickenburger', categoryLabel: 'تشكن برجر ووجبات', name: 'وجبة استربس 3 قطع', description: 'صوص مايونيز، صوص بيج تيستي، صوص شيدر، بطاطس، رغيف عيش.', price: 145, image: './images/chicken-strips.jpg' },
  { id: 'chk-7', category: 'chickenburger', categoryLabel: 'تشكن برجر ووجبات', name: 'صينية جافا - تكفي 8 أفراد', description: 'برجر، بطاطس، عيش رول، صوصات، خضار — تكفي 8 أفراد.', price: 800, image: './images/grill-platter.jpg' },

  // ساندوتشات وكرواسون (Sandwiches & Croissant)
  { id: 'sand-1', category: 'sandwiches', categoryLabel: 'ساندوتشات وكرواسون', name: 'كلاسيك كرواسون', description: 'كرواسون، جبن الشيدر، خس، جبن كريمي، جرجير.', price: 85, image: './images/croissant.jpg' },
  { id: 'sand-2', category: 'sandwiches', categoryLabel: 'ساندوتشات وكرواسون', name: 'كلوب ساندوتش', description: 'توست، التيركي المدخن، جبن الشيدر، جبن كريمي، شرائح خس، شرائح طماطم، شريحة من صدور الدجاج.', price: 110, image: './images/club-sandwich.jpg' },
  { id: 'sand-3', category: 'sandwiches', categoryLabel: 'ساندوتشات وكرواسون', name: 'فورماجيو', description: 'ميكس جبن، زيتون مخلل، بيكون، تركي مدخن، خس.', price: 105, image: './images/shawarma.jpg' },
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
    image: './images/java-storefront.jpg',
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
