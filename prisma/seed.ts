import 'dotenv/config';
import { PrismaClient } from '../src/generated/prisma/client';

const prisma = new PrismaClient();

const categories = [
  {
    slug: 'laptops',
    nameAr: 'لاب توبات',
    nameEn: 'Laptops',
    descriptionAr: 'أجهزة لاب توب جديدة ومستوردة بأفضل الأسعار',
    descriptionEn: 'New and imported laptops at competitive prices',
    imageUrl: '/images/placeholders/laptops.svg',
    sortOrder: 1,
  },
  {
    slug: 'paper-printers',
    nameAr: 'طابعات ورق',
    nameEn: 'Paper Printers',
    descriptionAr: 'طابعات مكتبية ليزر وحبر لجميع الاستخدامات',
    descriptionEn: 'Laser and inkjet office printers for every need',
    imageUrl: '/images/placeholders/paper-printers.svg',
    sortOrder: 2,
  },
  {
    slug: 'thermal-printers',
    nameAr: 'طابعات حرارية',
    nameEn: 'Thermal Printers',
    descriptionAr: 'طابعات فواتير حرارية للمحلات والمطاعم',
    descriptionEn: 'Thermal receipt printers for retail and restaurants',
    imageUrl: '/images/placeholders/thermal-printers.svg',
    sortOrder: 3,
  },
  {
    slug: 'label-printers',
    nameAr: 'طابعات استيكر',
    nameEn: 'Label & Sticker Printers',
    descriptionAr: 'طابعات باركود واستيكر للمخازن والمحلات',
    descriptionEn: 'Barcode and label printers for stores and warehouses',
    imageUrl: '/images/placeholders/label-printers.svg',
    sortOrder: 4,
  },
  {
    slug: 'pos-systems',
    nameAr: 'أنظمة نقطة البيع',
    nameEn: 'POS Systems',
    descriptionAr: 'أجهزة نقطة بيع متكاملة مع برنامج كاشير',
    descriptionEn: 'Complete POS terminals bundled with cashier software',
    imageUrl: '/images/placeholders/pos-systems.svg',
    sortOrder: 5,
  },
  {
    slug: 'cameras',
    nameAr: 'كاميرات المراقبة',
    nameEn: 'Security Cameras',
    descriptionAr: 'كاميرات مراقبة داخلية وخارجية وأنظمة متكاملة',
    descriptionEn: 'Indoor and outdoor surveillance cameras and full kits',
    imageUrl: '/images/placeholders/cameras.svg',
    sortOrder: 6,
  },
  {
    slug: 'accessories',
    nameAr: 'إكسسوارات',
    nameEn: 'Accessories',
    descriptionAr: 'ملحقات وإكسسوارات كمبيوتر متنوعة',
    descriptionEn: 'A variety of computer accessories',
    imageUrl: '/images/placeholders/accessories.svg',
    sortOrder: 7,
  },
];

const products = [
  // Laptops
  {
    slug: 'dell-latitude-5440',
    nameAr: 'لاب توب Dell Latitude 5440 جديد',
    nameEn: 'Dell Latitude 5440 (New)',
    descriptionAr: 'معالج Core i7 الجيل الثالث عشر، رام 16 جيجا، تخزين SSD 512 جيجا، شاشة 14 بوصة.',
    descriptionEn: '13th Gen Core i7, 16GB RAM, 512GB SSD, 14" display.',
    categorySlug: 'laptops',
    price: 45000,
    condition: 'NEW' as const,
    featured: true,
    image: '/images/products/laptops/laptop-open-white-background.jpg',
  },
  {
    slug: 'lenovo-thinkpad-e14',
    nameAr: 'لاب توب Lenovo ThinkPad E14 جديد',
    nameEn: 'Lenovo ThinkPad E14 (New)',
    descriptionAr: 'معالج Core i5 الجيل الثاني عشر، رام 8 جيجا، تخزين SSD 256 جيجا.',
    descriptionEn: '12th Gen Core i5, 8GB RAM, 256GB SSD.',
    categorySlug: 'laptops',
    price: 38000,
    condition: 'NEW' as const,
    featured: false,
    image: '/images/products/laptops/business-laptop-office-desk.jpg',
  },
  {
    slug: 'hp-elitebook-840-g5',
    nameAr: 'لاب توب HP EliteBook 840 G5 مستورد',
    nameEn: 'HP EliteBook 840 G5 (Imported)',
    descriptionAr: 'معالج Core i5 الجيل الثامن، رام 8 جيجا، تخزين SSD 256 جيجا، حالة ممتازة.',
    descriptionEn: '8th Gen Core i5, 8GB RAM, 256GB SSD, excellent condition.',
    categorySlug: 'laptops',
    price: 18000,
    condition: 'IMPORTED_USED' as const,
    featured: true,
    facebookLink: 'https://www.facebook.com/',
    image: '/images/products/laptops/laptop-digital-device.jpg',
  },
  {
    slug: 'dell-latitude-7490',
    nameAr: 'لاب توب Dell Latitude 7490 مستورد',
    nameEn: 'Dell Latitude 7490 (Imported)',
    descriptionAr: 'معالج Core i7 الجيل الثامن، رام 16 جيجا، تخزين SSD 256 جيجا.',
    descriptionEn: '8th Gen Core i7, 16GB RAM, 256GB SSD.',
    categorySlug: 'laptops',
    price: 16500,
    condition: 'IMPORTED_USED' as const,
    featured: false,
    image: '/images/products/laptops/business-laptop-office-desk.jpg',
  },
  // Paper printers
  {
    slug: 'canon-mf275dw',
    nameAr: 'طابعة Canon imageCLASS MF275dw',
    nameEn: 'Canon imageCLASS MF275dw',
    descriptionAr: 'طابعة ليزر متعددة الوظائف (طباعة، سكانر، فاكس) مع واي فاي.',
    descriptionEn: 'Multifunction laser printer (print, scan, fax) with Wi-Fi.',
    categorySlug: 'paper-printers',
    price: null,
    featured: false,
    image: '/images/products/paper-printers/modern-office-printer-desk.jpg',
  },
  {
    slug: 'hp-laserjet-m404dn',
    nameAr: 'طابعة HP LaserJet Pro M404dn',
    nameEn: 'HP LaserJet Pro M404dn',
    descriptionAr: 'طابعة ليزر أحادية اللون سريعة، مناسبة للمكاتب.',
    descriptionEn: 'Fast monochrome laser printer, ideal for offices.',
    categorySlug: 'paper-printers',
    price: 9500,
    featured: false,
    image: '/images/products/paper-printers/office-printer-hardware.jpg',
  },
  // Thermal printers
  {
    slug: 'epson-tm-t20iii',
    nameAr: 'طابعة فواتير حرارية Epson TM-T20III',
    nameEn: 'Epson TM-T20III Thermal Receipt Printer',
    descriptionAr: 'طابعة فواتير حرارية سريعة وموثوقة لمحلات البيع والمطاعم.',
    descriptionEn: 'Fast, reliable thermal receipt printer for retail and restaurants.',
    categorySlug: 'thermal-printers',
    price: 3200,
    featured: true,
    image: '/images/products/thermal-printers/pos-terminal-thermal-paper-roll.jpg',
  },
  {
    slug: 'xprinter-xp-58iih',
    nameAr: 'طابعة فواتير حرارية Xprinter XP-58IIH',
    nameEn: 'Xprinter XP-58IIH Thermal Receipt Printer',
    descriptionAr: 'طابعة فواتير حرارية اقتصادية مقاس 58 مم.',
    descriptionEn: 'Budget-friendly 58mm thermal receipt printer.',
    categorySlug: 'thermal-printers',
    price: 1450,
    featured: false,
    image: '/images/products/thermal-printers/cash-register-receipt-printer.jpg',
  },
  // Label printers
  {
    slug: 'zebra-gk420t',
    nameAr: 'طابعة استيكر وباركود Zebra GK420t',
    nameEn: 'Zebra GK420t Label & Barcode Printer',
    descriptionAr: 'طابعة باركود واستيكر احترافية للمخازن والمحلات.',
    descriptionEn: 'Professional barcode and label printer for warehouses and stores.',
    categorySlug: 'label-printers',
    price: 6800,
    featured: false,
    image: '/images/products/label-printers/portable-label-printer-desk.jpg',
  },
  {
    slug: 'tsc-te244',
    nameAr: 'طابعة استيكر TSC TE244',
    nameEn: 'TSC TE244 Label Printer',
    descriptionAr: 'طابعة استيكر باركود مناسبة للمشاريع الصغيرة والمتوسطة.',
    descriptionEn: 'Barcode label printer suited for small and medium businesses.',
    categorySlug: 'label-printers',
    price: 5200,
    featured: false,
    facebookLink: 'https://www.facebook.com/',
    image: '/images/products/label-printers/label-maker-printing.jpg',
  },
  // POS systems
  {
    slug: 'aures-sango-pos',
    nameAr: 'نظام نقطة بيع Aures Sango متكامل مع برنامج',
    nameEn: 'Aures Sango Complete POS System with Software',
    descriptionAr: 'جهاز نقطة بيع متكامل بشاشة لمس وبرنامج كاشير جاهز للتشغيل الفوري.',
    descriptionEn: 'All-in-one touchscreen POS terminal with cashier software, ready to run.',
    categorySlug: 'pos-systems',
    price: null,
    featured: true,
    facebookLink: 'https://www.facebook.com/',
    image: '/images/products/pos-systems/pos-system-cafe-checkout.jpg',
  },
  {
    slug: 'pos-bundle-standard',
    nameAr: 'نظام كاشير متكامل قياسي',
    nameEn: 'Standard POS Bundle',
    descriptionAr: 'شاشة نقطة بيع + طابعة فواتير + درج كاش + قارئ باركود.',
    descriptionEn: 'POS screen + receipt printer + cash drawer + barcode scanner.',
    categorySlug: 'pos-systems',
    price: 25000,
    featured: false,
    image: '/images/products/pos-systems/digital-payment-terminal-desk.jpg',
  },
  // Cameras
  {
    slug: 'hikvision-dome-2mp',
    nameAr: 'كاميرا مراقبة داخلية Hikvision 2 ميجا',
    nameEn: 'Hikvision 2MP Indoor Dome Camera',
    descriptionAr: 'كاميرا دوم داخلية بدقة 2 ميجابكسل ورؤية ليلية.',
    descriptionEn: '2MP indoor dome camera with night vision.',
    categorySlug: 'cameras',
    price: 850,
    featured: false,
    image: '/images/products/cameras/security-camera-cctv.jpg',
  },
  {
    slug: 'hikvision-bullet-4mp',
    nameAr: 'كاميرا مراقبة خارجية Hikvision 4 ميجا',
    nameEn: 'Hikvision 4MP Outdoor Bullet Camera',
    descriptionAr: 'كاميرا بوليت خارجية مقاومة للعوامل الجوية بدقة 4 ميجابكسل.',
    descriptionEn: 'Weatherproof 4MP outdoor bullet camera.',
    categorySlug: 'cameras',
    price: 1200,
    featured: false,
    image: '/images/products/cameras/security-camera-outdoor.jpg',
  },
  {
    slug: 'cctv-kit-4ch',
    nameAr: 'نظام كاميرات متكامل 4 كاميرات + جهاز تسجيل',
    nameEn: 'Complete 4-Camera CCTV Kit with DVR',
    descriptionAr: '4 كاميرات مراقبة + جهاز تسجيل DVR + هارد تخزين، شامل التركيب.',
    descriptionEn: '4 cameras + DVR recorder + storage drive, installation included.',
    categorySlug: 'cameras',
    price: 9800,
    featured: true,
    image: '/images/products/cameras/cctv-surveillance-camera.jpg',
  },
  // Accessories
  {
    slug: 'wireless-keyboard-mouse',
    nameAr: 'طقم لوحة مفاتيح وماوس لاسلكي',
    nameEn: 'Wireless Keyboard & Mouse Set',
    descriptionAr: 'طقم لوحة مفاتيح وماوس لاسلكي عملي لمكان العمل.',
    descriptionEn: 'A practical wireless keyboard and mouse set for the workplace.',
    categorySlug: 'accessories',
    price: 450,
    featured: false,
    image: '/images/products/accessories/keyboard-mouse-set-white.jpg',
  },
  {
    slug: 'ups-650va',
    nameAr: 'وحدة حماية طاقة UPS 650VA',
    nameEn: '650VA UPS Power Backup',
    descriptionAr: 'وحدة حماية من انقطاع الكهرباء لحماية الأجهزة الحساسة.',
    descriptionEn: 'Power backup unit to protect sensitive equipment from outages.',
    categorySlug: 'accessories',
    price: 1350,
    featured: false,
    image: '/images/products/accessories/minimalist-keyboard-mouse-workspace.jpg',
  },
  {
    slug: 'barcode-scanner',
    nameAr: 'سكانر باركود لاسلكي',
    nameEn: 'Wireless Barcode Scanner',
    descriptionAr: 'قارئ باركود لاسلكي سريع ومتوافق مع أغلب أنظمة نقاط البيع.',
    descriptionEn: 'Fast wireless barcode scanner compatible with most POS systems.',
    categorySlug: 'accessories',
    price: 1800,
    featured: false,
    image: '/images/products/accessories/wireless-keyboard-mouse-dark.jpg',
  },
];

const maintenancePlans = [
  {
    slug: 'basic',
    nameAr: 'الباقة الأساسية',
    nameEn: 'Basic Plan',
    descriptionAr: 'مناسبة للمكاتب الصغيرة التي تحتاج صيانة دورية بسيطة.',
    descriptionEn: 'Suited for small offices needing simple periodic maintenance.',
    featuresAr: 'زيارة شهرية للصيانة الوقائية\nفحص عام للأجهزة\nدعم فني عبر الهاتف\nخصم 10% على قطع الغيار',
    featuresEn: 'One preventive maintenance visit per month\nGeneral equipment checkup\nPhone support\n10% discount on spare parts',
    price: 500,
    periodAr: 'شهرياً',
    periodEn: 'Monthly',
    sortOrder: 1,
  },
  {
    slug: 'standard',
    nameAr: 'الباقة المتقدمة',
    nameEn: 'Standard Plan',
    descriptionAr: 'للشركات التي تعتمد على أجهزتها ونقاط بيعها بشكل يومي.',
    descriptionEn: 'For businesses that rely daily on their equipment and POS systems.',
    featuresAr:
      'كل مميزات الباقة الأساسية\nزيارتين شهرياً\nأولوية استجابة خلال 24 ساعة\nصيانة الطابعات وأنظمة نقاط البيع\nخصم 15% على قطع الغيار',
    featuresEn:
      'Everything in the Basic plan\nTwo visits per month\nPriority 24-hour response\nPrinter and POS system maintenance\n15% discount on spare parts',
    price: 1200,
    periodAr: 'شهرياً',
    periodEn: 'Monthly',
    sortOrder: 2,
  },
  {
    slug: 'premium',
    nameAr: 'الباقة الشاملة',
    nameEn: 'Premium Plan',
    descriptionAr: 'تغطية شاملة لكل أجهزة الشركة مع دعم فوري على مدار الساعة.',
    descriptionEn: 'Full coverage for all company equipment with round-the-clock support.',
    featuresAr:
      'كل مميزات الباقة المتقدمة\nدعم فني على مدار الساعة\nزيارات غير محدودة عند الحاجة\nصيانة كاميرات المراقبة والشبكات\nجهاز بديل مؤقت عند الأعطال الكبرى\nخصم 25% على قطع الغيار',
    featuresEn:
      'Everything in the Standard plan\n24/7 technical support\nUnlimited visits as needed\nCamera and network maintenance\nTemporary replacement device for major failures\n25% discount on spare parts',
    price: 2500,
    periodAr: 'شهرياً',
    periodEn: 'Monthly',
    sortOrder: 3,
  },
];

async function main() {
  console.log('Seeding database...');

  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.maintenancePlan.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.siteSettings.deleteMany();

  const categoryIdBySlug = new Map<string, string>();
  for (const category of categories) {
    const created = await prisma.category.create({ data: category });
    categoryIdBySlug.set(category.slug, created.id);
  }

  for (const product of products) {
    const { categorySlug, image, ...data } = product;
    const categoryId = categoryIdBySlug.get(categorySlug);
    if (!categoryId) throw new Error(`Unknown category slug: ${categorySlug}`);

    await prisma.product.create({
      data: {
        ...data,
        categoryId,
        images: { create: [{ url: image, sortOrder: 0 }] },
      },
    });
  }

  for (const plan of maintenancePlans) {
    await prisma.maintenancePlan.create({ data: plan });
  }

  await prisma.siteSettings.create({
    data: {
      id: 1,
      phone: '+20 100 000 0000',
      whatsapp: '+20 100 000 0000',
      addressAr: 'القاهرة، مصر',
      addressEn: 'Cairo, Egypt',
      facebookUrl: 'https://www.facebook.com/',
      email: 'info@madartechnology.com',
      heroTitleAr: 'حلول تقنية ذكية لأعمالك',
      heroTitleEn: 'Smart Tech Solutions for Your Business',
      heroSubtitleAr:
        'مدار تكنولوجي — بيع أجهزة الكمبيوتر والطابعات وأنظمة نقاط البيع والكاميرات، مع صيانة وعقود صيانة شاملة',
      heroSubtitleEn:
        'Madar Technology — computers, printers, POS systems and cameras, plus full maintenance contracts',
    },
  });

  console.log(
    `Seeded ${categories.length} categories, ${products.length} products, ${maintenancePlans.length} maintenance plans.`
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
