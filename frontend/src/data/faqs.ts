export type FAQCategory =
  | 'getting_started'
  | 'account'
  | 'customer'
  | 'worker'
  | 'jobs'
  | 'offers'
  | 'messages'
  | 'payments'
  | 'verification'
  | 'notifications'
  | 'ratings'
  | 'cancellations'
  | 'privacy'
  | 'technical'
  | 'general';

export interface FAQCategoryInfo {
  id: FAQCategory;
  name: string;
  nameUrdu: string;
  iconName: string;
}

export interface FAQItem {
  id: string;
  category: FAQCategory;
  categoryName: string;
  categoryNameUrdu: string;
  question: string;
  questionUrdu: string;
  answer: string;
  answerUrdu: string;
  targetRole?: 'customer' | 'worker' | 'both';
  keywords: string[];
}

export const FAQ_CATEGORIES: FAQCategoryInfo[] = [
  { id: 'getting_started', name: 'Getting Started', nameUrdu: 'آغاز اور تعارف', iconName: 'rocket-outline' },
  { id: 'account', name: 'Account & Profile', nameUrdu: 'اکاؤنٹ اور پروفائل', iconName: 'person-outline' },
  { id: 'customer', name: 'Customer Features', nameUrdu: 'کسٹمر سہولیات', iconName: 'people-outline' },
  { id: 'worker', name: 'Worker Features', nameUrdu: 'کاریگر سہولیات', iconName: 'construct-outline' },
  { id: 'jobs', name: 'Jobs & Bookings', nameUrdu: 'جابز اور بکنگز', iconName: 'briefcase-outline' },
  { id: 'offers', name: 'Offers & Requests', nameUrdu: 'پیشکش اور درخواستیں', iconName: 'pricetag-outline' },
  { id: 'messages', name: 'Messages & Calling', nameUrdu: 'پیغامات اور کالز', iconName: 'chatbubble-outline' },
  { id: 'payments', name: 'Payments & Refunds', nameUrdu: 'ادائیگیاں اور فیس', iconName: 'cash-outline' },
  { id: 'verification', name: 'Verification & Security', nameUrdu: 'تصدیق اور سیکیورٹی', iconName: 'shield-checkmark-outline' },
  { id: 'notifications', name: 'Notifications', nameUrdu: 'اطلاعات (نوٹیفیکیشنز)', iconName: 'notifications-outline' },
  { id: 'ratings', name: 'Ratings & Reviews', nameUrdu: 'ریٹنگ اور آراء', iconName: 'star-outline' },
  { id: 'cancellations', name: 'Cancellations & Disputes', nameUrdu: 'منسوخی اور تنازعات', iconName: 'close-circle-outline' },
  { id: 'privacy', name: 'Privacy & Safety', nameUrdu: 'رازداری اور تحفظ', iconName: 'lock-closed-outline' },
  { id: 'technical', name: 'Technical Issues', nameUrdu: 'تکنیکی مسائل', iconName: 'hardware-chip-outline' },
  { id: 'general', name: 'General Questions', nameUrdu: 'عمومی سوالات', iconName: 'help-circle-outline' },
];

export const FAQ_DATA: FAQItem[] = [
  // 1. Getting Started
  {
    id: 'faq_gs_1',
    category: 'getting_started',
    categoryName: 'Getting Started',
    categoryNameUrdu: 'آغاز اور تعارف',
    question: 'What is Sazgar and how does it work?',
    questionUrdu: 'سازگار کیا ہے اور یہ کیسے کام کرتا ہے؟',
    answer:
      'Sazgar is Pakistan’s leading verified on-demand platform that connects homeowners and businesses with vetted local technicians (electricians, plumbers, mechanics, carpenters, and more). Customers post requests, receive offers, and hire trusted pros with upfront transparent pricing.',
    answerUrdu:
      'سازگار پاکستان کا معتبر پلیٹ فارم ہے جو صارفین کو تصدیق شدہ مقامی کاریگروں (الیکٹریشن، پلمبر، مکینک، کارپینٹر وغیرہ) سے جوڑتا ہے۔ صارفین اپنی ضرورت کے مطابق کام پوسٹ کر سکتے ہیں اور براہِ راست ماہر کاریگر منتخب کر سکتے ہیں۔',
    targetRole: 'both',
    keywords: ['about', 'how it works', 'intro', 'sazgar', 'purpose', 'تعارف', 'کیسے کام کرتا ہے'],
  },
  {
    id: 'faq_gs_2',
    category: 'getting_started',
    categoryName: 'Getting Started',
    categoryNameUrdu: 'آغاز اور تعارف',
    question: 'How do I register a new account on Sazgar?',
    questionUrdu: 'سازگار پر نیا اکاؤنٹ کیسے بنایا جائے؟',
    answer:
      'Simply enter your active Pakistani mobile phone number on the Welcome screen. You will receive a 6-digit OTP code via SMS. Once verified, choose your role (Customer or Worker), complete your profile details (name, province, city), and you are ready to go.',
    answerUrdu:
      'ویلکم اسکرین پر اپنا موبائل نمبر درج کریں۔ آپ کے نمبر پر 6 ہندسوں کا OTP کوڈ موصول ہوگا۔ تصدیق کے بعد اپنا کردار (کسٹمر یا کاریگر) منتخب کریں اور نام، صوبہ اور شہر کا اندراج کر کے اکاؤنٹ مکمل کریں۔',
    targetRole: 'both',
    keywords: ['signup', 'register', 'create account', 'phone', 'otp', 'اکاؤنٹ', 'رجسٹریشن', 'او ٹی پی'],
  },
  {
    id: 'faq_gs_3',
    category: 'getting_started',
    categoryName: 'Getting Started',
    categoryNameUrdu: 'آغاز اور تعارف',
    question: 'Is Sazgar free to download and use for customers?',
    questionUrdu: 'کیا کسٹمرز کے لیے سازگار ایپ مفت ہے؟',
    answer:
      'Yes! Registering and browsing verified technicians or posting job requests is completely free for customers. You only pay for the actual services rendered upon successful job completion.',
    answerUrdu:
      'جی ہاں! کسٹمرز کے لیے ایپ ڈاؤنلوڈ کرنا، کاریگر تلاش کرنا اور کام پوسٹ کرنا بالکل مفت ہے۔ آپ صرف کام کی تسلی بخش تکمیل پر کاریگر کو طے شدہ معاوضہ ادا کرتے ہیں۔',
    targetRole: 'customer',
    keywords: ['free', 'cost', 'charges', 'download', 'pricing', 'مفت', 'فیس'],
  },

  // 2. Account & Profile
  {
    id: 'faq_acc_1',
    category: 'account',
    categoryName: 'Account & Profile',
    categoryNameUrdu: 'اکاؤنٹ اور پروفائل',
    question: 'How can I change my phone number?',
    questionUrdu: 'میں اپنا فون نمبر کیسے تبدیل کر سکتا ہوں؟',
    answer:
      'Go to Settings > Profile > Change Phone Number. Enter your new mobile number and verify it with the 6-digit OTP sent to that number. Once verified, your account immediately switches to the new number.',
    answerUrdu:
      'سیٹنگز میں جائیں، پروفائل اوپن کریں اور "Change Phone Number" پر ٹیپ کریں۔ نیا نمبر درج کریں اور اس پر آنے والے OTP کوڈ سے تصدیق کریں۔ تصدیق کے بعد نیا نمبر فوری طور پر فعال ہو جائے گا۔',
    targetRole: 'both',
    keywords: ['change phone', 'phone number', 'update mobile', 'نیا نمبر', 'فون نمبر تبدیل'],
  },
  {
    id: 'faq_acc_2',
    category: 'account',
    categoryName: 'Account & Profile',
    categoryNameUrdu: 'اکاؤنٹ اور پروفائل',
    question: 'Can I edit my name, province, city, and avatar photo?',
    questionUrdu: 'کیا میں اپنا نام، صوبہ، شہر اور تصویر تبدیل کر سکتا ہوں؟',
    answer:
      'Yes. Go to Settings > Profile > Edit Profile. From here, you can tap your photo to choose a custom gallery image or predefined avatar, update your name, change your province, and pick your city. Tapping "Save Changes" updates your profile instantly.',
    answerUrdu:
      'جی ہاں۔ سیٹنگز > پروفائل > "Edit Profile" میں جائیں۔ یہاں آپ تصویر تبدیل کر سکتے ہیں، اپنا نام اپڈیٹ کر سکتے ہیں اور اپنے صوبے اور شہر کا نیا انتخاب کر سکتے ہیں۔',
    targetRole: 'both',
    keywords: ['edit profile', 'name', 'city', 'province', 'avatar', 'photo', 'پروفائل میں ترمیم', 'تصویر', 'شہر'],
  },
  {
    id: 'faq_acc_3',
    category: 'account',
    categoryName: 'Account & Profile',
    categoryNameUrdu: 'اکاؤنٹ اور پروفائل',
    question: 'How do I delete my Sazgar account permanently?',
    questionUrdu: 'سازگار اکاؤنٹ مستقل طور پر کیسے ڈیلیٹ کریں؟',
    answer:
      'In Settings > Profile, scroll to the bottom and tap "Delete Account". Review the warnings regarding past jobs and data deletion, confirm your request, and your profile, history, and personal data will be completely deleted from our servers.',
    answerUrdu:
      'پروفائل اسکرین کے نیچے "Delete Account" کا آپشن موجود ہے۔ تصدیقی انتباہات پڑھنے کے بعد تصدیق کریں، آپ کا اکاؤنٹ اور تمام متعلقہ ڈیٹا سرور سے مستقل ڈیلیٹ کر دیا جائے گا۔',
    targetRole: 'both',
    keywords: ['delete account', 'remove', 'erase', 'اکاؤنٹ ڈیلیٹ', 'ختم'],
  },

  // 3. Customer Features
  {
    id: 'faq_cust_1',
    category: 'customer',
    categoryName: 'Customer Features',
    categoryNameUrdu: 'کسٹمر سہولیات',
    question: 'How do I post a service request as a customer?',
    questionUrdu: 'کسٹمر کے طور پر سروس کی درخواست کیسے پوسٹ کی جائے؟',
    answer:
      'From the Customer Dashboard, tap the "Post a Job" or search bar. Select the service category (Electrician, Plumber, Mechanic, etc.), describe your problem, select your city/location, set your preferred schedule, and submit. Nearby verified workers will instantly send offers.',
    answerUrdu:
      'کسٹمر ڈیش بورڈ پر جا کر سروس کی کیٹیگری منتخب کریں (مثلاً الیکٹریشن، پلمبر وغیرہ)، اپنے مسئلے کی تفصیل اور لوکیشن درج کریں اور ریکویسٹ پوسٹ کر دیں۔ قریبی کاریگر آپ کو فوری آفرز بھیجیں گے۔',
    targetRole: 'customer',
    keywords: ['post job', 'request service', 'hire worker', 'کام پوسٹ کریں', 'درخواست'],
  },
  {
    id: 'faq_cust_2',
    category: 'customer',
    categoryName: 'Customer Features',
    categoryNameUrdu: 'کسٹمر سہولیات',
    question: 'How do I know a worker is trustworthy before hiring?',
    questionUrdu: 'کسی کاریگر کو منتخب کرنے سے پہلے اس کی ساکھ کا کیسے پتہ چلے گا؟',
    answer:
      'All workers display their star ratings, total completed jobs, customer reviews, and verification badges directly on their profile. You can review past customer feedback before accepting any offer.',
    answerUrdu:
      'ہر کاریگر کی پروفائل پر اس کی سٹار ریٹنگ، مکمل شدہ کاموں کی تعداد، ماضی کے کسٹمرز کے تبصرے اور تصدیقی بیج موجود ہوتے ہیں جنہیں دیکھ کر آپ اعتماد کے ساتھ انتخاب کر سکتے ہیں۔',
    targetRole: 'customer',
    keywords: ['trust', 'reviews', 'ratings', 'safety', 'اعتماد', 'ریٹنگ'],
  },

  // 4. Worker Features
  {
    id: 'faq_work_1',
    category: 'worker',
    categoryName: 'Worker Features',
    categoryNameUrdu: 'کاریگر سہولیات',
    question: 'How do skilled technicians receive job requests?',
    questionUrdu: 'کاریگروں کو کام کی درخواستیں کیسے ملتی ہیں؟',
    answer:
      'When you are marked as "Online" on your Worker Dashboard, you receive push notifications and live feed alerts whenever a customer posts a task in your trade category and geographic area. You can view job details and submit your quote.',
    answerUrdu:
      'جب آپ ورکر ڈیش بورڈ پر "آن لائن" ہوتے ہیں تو آپ کے متعلقہ شعبے اور علاقے میں نیا کام پوسٹ ہوتے ہی آپ کو فوری نوٹیفیکیشن ملتا ہے، جس پر آپ اپنی ریٹ آفر جمع کروا سکتے ہیں۔',
    targetRole: 'worker',
    keywords: ['worker jobs', 'receive requests', 'quotes', 'کاریگر', 'جابز ملنا'],
  },
  {
    id: 'faq_work_2',
    category: 'worker',
    categoryName: 'Worker Features',
    categoryNameUrdu: 'کاریگر سہولیات',
    question: 'Can workers set their own prices and working hours?',
    questionUrdu: 'کیا کاریگر اپنے کام کے اوقات اور فیس خود طے کر سکتے ہیں؟',
    answer:
      'Yes. As an independent professional on Sazgar, you have complete flexibility to toggle your availability on/off and send custom price quotes tailored to the specific job scope.',
    answerUrdu:
      'جی ہاں۔ آپ سازگار پر اپنی مرضی کے اوقات میں آن لائن ہو سکتے ہیں اور کام کی نوعیت کے مطابق اپنا معاوضہ یا کوٹیشن کسٹمر کو پیش کر سکتے ہیں۔',
    targetRole: 'worker',
    keywords: ['pricing', 'hours', 'availability', 'online', 'اوقات', 'فیس'],
  },

  // 5. Jobs & Bookings
  {
    id: 'faq_jobs_1',
    category: 'jobs',
    categoryName: 'Jobs & Bookings',
    categoryNameUrdu: 'جابز اور بکنگز',
    question: 'What happens after I accept a worker’s offer?',
    questionUrdu: 'کاریگر کی آفر قبول کرنے کے بعد کیا ہوتا ہے؟',
    answer:
      'Once you accept an offer, the job status moves to "Booked". You receive direct contact details and live arrival updates. The technician arrives at your premises at the agreed schedule with appropriate tools.',
    answerUrdu:
      'آفر قبول کرنے کے بعد بکنگ کنفرم ہو جاتی ہے۔ آپ کو کاریگر کے رابطے کی تفصیلات مل جاتی ہیں اور وہ طے شدہ وقت پر مطلوبہ اوزاروں کے ساتھ آپ کے ایڈریس پر پہنچ جاتا ہے۔',
    targetRole: 'both',
    keywords: ['booking', 'accept offer', 'schedule', 'arrival', 'بکنگ', 'طے شدہ وقت'],
  },
  {
    id: 'faq_jobs_2',
    category: 'jobs',
    categoryName: 'Jobs & Bookings',
    categoryNameUrdu: 'جابز اور بکنگز',
    question: 'What should I do if a technician arrives late or does not show up?',
    questionUrdu: 'اگر کاریگر وقت پر نہ پہنچے تو کیا کرنا چاہیے؟',
    answer:
      'You can call or message the worker directly through the app. If there is an unexpected delay or no response within 15 minutes of the agreed time, you can cancel the booking without any penalty and re-assign the job.',
    answerUrdu:
      'آپ ایپ کے ذریعے کاریگر کو کال یا میسج کر سکتے ہیں۔ اگر وہ وقت پر رابطہ نہ کرے تو آپ بغیر کسی کٹوتی کے بکنگ منسوخ کر کے دوسرے قریبی کاریگر کا انتخاب کر سکتے ہیں۔',
    targetRole: 'customer',
    keywords: ['late', 'no show', 'delay', 'تاخیر', 'کاریگر نہ آئے'],
  },

  // 6. Offers & Requests
  {
    id: 'faq_off_1',
    category: 'offers',
    categoryName: 'Offers & Requests',
    categoryNameUrdu: 'پیشکش اور درخواستیں',
    question: 'Can I negotiate the price quote sent by a worker?',
    questionUrdu: 'کیا کاریگر کی بھیجی گئی قیمت پر بات چیت کی جا سکتی ہے؟',
    answer:
      'Yes, you can use the built-in in-app chat or phone feature to clarify task details, discuss parts/material costs, and agree on a mutually fair final price before confirming the booking.',
    answerUrdu:
      'جی ہاں، بکنگ حتمی کرنے سے پہلے آپ ان-ایپ چیٹ یا کال کے ذریعے میٹریل اور کام کے معاوضے کے متعلق باہمی تسلی سے حتمی قیمت طے کر سکتے ہیں۔',
    targetRole: 'both',
    keywords: ['negotiate', 'bids', 'quotes', 'bargain', 'قیمت', 'مذاکرات'],
  },

  // 7. Messages & Communication
  {
    id: 'faq_msg_1',
    category: 'messages',
    categoryName: 'Messages & Calling',
    categoryNameUrdu: 'پیغامات اور کالز',
    question: 'How do customers and technicians communicate on Sazgar?',
    questionUrdu: 'سازگار پر کسٹمر اور کاریگر کے درمیان رابطہ کیسے ہوتا ہے؟',
    answer:
      'Communication is enabled through direct in-app messaging and standard phone calls once an offer is accepted. Your communication history remains safe and accessible within your booking details.',
    answerUrdu:
      'آفر منظور ہونے کے بعد آپ ان-ایپ میسجنگ اور براہ راست فون کال کے ذریعے فوری رابطہ کر سکتے ہیں۔',
    targetRole: 'both',
    keywords: ['chat', 'call', 'message', 'phone', 'رابطہ', 'میسج', 'کال'],
  },

  // 8. Payments & Refunds
  {
    id: 'faq_pay_1',
    category: 'payments',
    categoryName: 'Payments & Refunds',
    categoryNameUrdu: 'ادائیگیاں اور فیس',
    question: 'What payment methods are supported on Sazgar?',
    questionUrdu: 'سازگار پر ادائیگی کے کون سے طریقے دستیاب ہیں؟',
    answer:
      'Currently, direct Cash on Completion is the primary payment method. Customers pay the technician directly once the work is thoroughly inspected and completed to satisfaction.',
    answerUrdu:
      'فی الوقت کیش آن ڈلیوری (کام مکمل ہونے پر نقد ادائیگی) بنیادی طریقہ ہے۔ کام تسلی بخش ہونے کے بعد کسٹمر کاریگر کو براہ راست طے شدہ نقد رقم ادا کرتا ہے۔',
    targetRole: 'both',
    keywords: ['payment', 'cash', 'how to pay', 'fees', 'ادائیگی', 'کیش', 'پیسے'],
  },
  {
    id: 'faq_pay_2',
    category: 'payments',
    categoryName: 'Payments & Refunds',
    categoryNameUrdu: 'ادائیگیاں اور فیس',
    question: 'Do I have to pay anything in advance before work starts?',
    questionUrdu: 'کیا کام شروع ہونے سے پہلے ایڈوانس دینا ضروری ہے؟',
    answer:
      'No labor fees should be paid in advance. In case expensive replacement hardware or spare parts are needed, ensure proper official vendor receipts are shared before reimbursing material expenses.',
    answerUrdu:
      'محنتانے کا کوئی ایڈوانس پہلے ادا نہ کریں۔ اگر سامان یا پارٹس خریدنا ضروری ہوں تو دکان کی باقاعدہ رسید دیکھ کر سامان کی قیمت ادا کریں۔',
    targetRole: 'customer',
    keywords: ['advance', 'materials', 'receipts', 'ایڈوانس', 'سامان'],
  },

  // 9. Verification & Security
  {
    id: 'faq_ver_1',
    category: 'verification',
    categoryName: 'Verification & Security',
    categoryNameUrdu: 'تصدیق اور سیکیورٹی',
    question: 'How are technicians verified on Sazgar?',
    questionUrdu: 'سازگار پر کاریگروں کی تصدیق کیسے کی جاتی ہے؟',
    answer:
      'Every technician undergoes government-issued CNIC identity verification, trade skill vetting, and basic background verification before being approved to receive jobs on Sazgar.',
    answerUrdu:
      'ہر کاریگر کا قومی شناختی کارڈ، بنیادی تصدیقی ریکارڈ اور فنی مہارت کا جائزہ لینے کے بعد ہی اسے ایپ پر کام کرنے کی اجازت دی جاتی ہے۔',
    targetRole: 'both',
    keywords: ['cnic', 'verification', 'background check', 'شناختی کارڈ', 'تصدیق'],
  },

  // 10. Notifications
  {
    id: 'faq_notif_1',
    category: 'notifications',
    categoryName: 'Notifications',
    categoryNameUrdu: 'اطلاعات (نوٹیفیکیشنز)',
    question: 'How can I customize my notification preferences?',
    questionUrdu: 'میں اپنی نوٹیفیکیشن ترتیبات کیسے تبدیل کر سکتا ہوں؟',
    answer:
      'Go to Settings > Notifications. Here you can toggle push alerts for new job offers, booking status changes, reminders, and promotional updates according to your preference.',
    answerUrdu:
      'سیٹنگز > نوٹیفیکیشنز میں جا کر آپ نئی جابز، بکنگ اسٹیٹس اور ضروری پیغامات کی اطلاعات کو اپنی مرضی سے آن یا آف کر سکتے ہیں۔',
    targetRole: 'both',
    keywords: ['notifications', 'alerts', 'push', 'نوٹیفیکیشن', 'اطلاعات'],
  },

  // 11. Ratings & Reviews
  {
    id: 'faq_rat_1',
    category: 'ratings',
    categoryName: 'Ratings & Reviews',
    categoryNameUrdu: 'ریٹنگ اور آراء',
    question: 'How do ratings and reviews work?',
    questionUrdu: 'ریٹنگ اور فیڈ بیک کا نظام کیسے کام کرتا ہے؟',
    answer:
      'After a job is marked completed, both customer and worker can submit a 1 to 5 star rating and written review. Honest reviews help maintain high service standards and reward dedicated professionals.',
    answerUrdu:
      'کام مکمل ہونے کے بعد کسٹمر اور کاریگر ایک دوسرے کو 1 سے 5 سٹار ریٹنگ اور تبصرہ دے سکتے ہیں۔ یہ فیڈ بیک سسٹم کمیونٹی کے معیار کو برقرار رکھتا ہے۔',
    targetRole: 'both',
    keywords: ['ratings', 'stars', 'feedback', 'reviews', 'سٹار', 'ریٹنگ', 'تبصرہ'],
  },

  // 12. Cancellations & Disputes
  {
    id: 'faq_can_1',
    category: 'cancellations',
    categoryName: 'Cancellations & Disputes',
    categoryNameUrdu: 'منسوخی اور تنازعات',
    question: 'Can I cancel a booking after accepting an offer?',
    questionUrdu: 'کیا بکنگ کنفرم ہونے کے بعد منسوخ کی جا سکتی ہے؟',
    answer:
      'Yes, you can cancel a booking from the booking details screen prior to the technician’s arrival. Please provide a clear cancellation reason so we can improve platform reliability.',
    answerUrdu:
      'جی ہاں، کاریگر کی روانگی سے پہلے آپ بکنگ منسوخ کر سکتے ہیں۔ مناسب وجہ منتخب کر کے منسوخی کی جا سکتی ہے۔',
    targetRole: 'both',
    keywords: ['cancel', 'dispute', 'cancellation policy', 'منسوخی', 'کینسل'],
  },
  {
    id: 'faq_can_2',
    category: 'cancellations',
    categoryName: 'Cancellations & Disputes',
    categoryNameUrdu: 'منسوخی اور تنازعات',
    question: 'What if the work done is unsatisfactory or incomplete?',
    questionUrdu: 'اگر کاریگر کا کام تسلی بخش نہ ہو تو کیا کریں؟',
    answer:
      'Do not mark the job as completed if work is unfinished. Contact the technician to fix the discrepancy. If unresolved, contact Sazgar Support via the Contact Support screen for prompt mediation.',
    answerUrdu:
      'اگر کام نامکمل یا غیر معیاری ہو تو جاب کو مکمل مارک نہ کریں۔ فوری طور پر کاریگر سے درستگی کی بات کریں یا ایپ میں سپورٹ ٹیم سے رابطہ کریں۔',
    targetRole: 'customer',
    keywords: ['unsatisfactory', 'complaint', 'problem', 'مسئلہ', 'شکایت'],
  },

  // 13. Privacy & Safety
  {
    id: 'faq_priv_1',
    category: 'privacy',
    categoryName: 'Privacy & Safety',
    categoryNameUrdu: 'رازداری اور تحفظ',
    question: 'Is my personal data and location kept private?',
    questionUrdu: 'کیا میری ذاتی معلومات اور پتہ محفوظ رہتے ہیں؟',
    answer:
      'Yes. Your full contact details and exact location are only revealed to a confirmed technician who is hired for that specific job. We do not sell or expose your private data to third-party advertisers.',
    answerUrdu:
      'جی ہاں۔ آپ کا مکمل پتہ اور فون نمبر صرف اسی تصدیق شدہ کاریگر کو ظاہر ہوتا ہے جس کی بکنگ آپ کنفرم کرتے ہیں۔ ہم آپ کا ڈیٹا کسی تیسرے فریق کو فروخت نہیں کرتے۔',
    targetRole: 'both',
    keywords: ['privacy', 'safety', 'data', 'location', 'تحفظ', 'رازداری'],
  },

  // 14. Technical Issues
  {
    id: 'faq_tech_1',
    category: 'technical',
    categoryName: 'Technical Issues',
    categoryNameUrdu: 'تکنیکی مسائل',
    question: 'The app is running slowly or showing outdated information. What should I do?',
    questionUrdu: 'اگر ایپ سست ہو یا پرانی معلومات دکھا رہی ہو تو کیا کریں؟',
    answer:
      'Go to Settings > Clear App Cache. Tapping this removes temporary cached files and re-syncs fresh data from the server. Ensure your internet connection is active and stable.',
    answerUrdu:
      'سیٹنگز میں جائیں اور "Clear App Cache" پر ٹیپ کریں۔ اس سے تمام عارضی فائلیں ختم ہو کر تازہ ڈیٹا لوڈ ہو جاتا ہے۔ اپنا انٹرنیٹ کنکشن بھی چیک کریں۔',
    targetRole: 'both',
    keywords: ['slow', 'cache', 'bug', 'crash', 'freeze', 'کیشے', 'سست', 'مسئلہ'],
  },

  // 15. General Questions
  {
    id: 'faq_gen_1',
    category: 'general',
    categoryName: 'General Questions',
    categoryNameUrdu: 'عمومی سوالات',
    question: 'Which cities does Sazgar currently operate in?',
    questionUrdu: 'سازگار اس وقت کن شہروں میں کام کر رہا ہے؟',
    answer:
      'Sazgar operates across major cities in Pakistan including Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Gujranwala, and is rapidly expanding into surrounding districts.',
    answerUrdu:
      'سازگار اس وقت لاہور، کراچی، اسلام آباد، راولپنڈی، فیصل آباد، ملتان، پشاور، گوجرانوالہ سمیت پاکستان کے بڑے شہروں میں دستیاب ہے اور مسلسل نئے علاقوں میں وسعت پا رہا ہے۔',
    targetRole: 'both',
    keywords: ['cities', 'coverage', 'location', 'available', 'شہر', 'سروس ایریا'],
  },
  {
    id: 'faq_gen_2',
    category: 'general',
    categoryName: 'General Questions',
    categoryNameUrdu: 'عمومی سوالات',
    question: 'How do I switch the application between Urdu and English?',
    questionUrdu: 'ایپ کی زبان اردو اور انگریزی میں کیسے تبدیل کریں؟',
    answer:
      'Go to Settings > Language. Choose either English or اردو (Urdu). The entire application layout, text, and directions immediately update to your chosen language.',
    answerUrdu:
      'سیٹنگز میں جائیں اور "Language" پر ٹیپ کریں۔ آپ جب چاہیں اردو یا انگریزی کا انتخاب کر سکتے ہیں اور پوری ایپ فوری طور پر اس زبان میں تبدیل ہو جائے گی۔',
    targetRole: 'both',
    keywords: ['language', 'urdu', 'english', 'زبان', 'اردو', 'انگلش'],
  },
  {
    id: 'faq_gen_3',
    category: 'general',
    categoryName: 'General Questions',
    categoryNameUrdu: 'عمومی سوالات',
    question: 'How do I switch between Light and Dark themes?',
    questionUrdu: 'لائٹ اور ڈارک موڈ میں کیسے تبدیل کریں؟',
    answer:
      'Go to Settings > Theme. Select Light, Dark, or System Default. Your preference is remembered automatically every time you launch the app.',
    answerUrdu:
      'سیٹنگز > تھیم میں جا کر آپ لائٹ موڈ، ڈارک موڈ یا سسٹم ڈیفالٹ کا انتخاب کر سکتے ہیں۔',
    targetRole: 'both',
    keywords: ['theme', 'dark mode', 'light mode', 'ڈارک موڈ', 'تھیم'],
  },
];

/**
 * Intelligent Smart FAQ Search:
 * Relevance ranking:
 * - Title exact or contains: score 10
 * - Keywords match: score 7
 * - Category match: score 5
 * - Answer contains: score 3
 */
export function searchFAQs(
  query: string,
  selectedCategory: FAQCategory | 'all' = 'all',
  isUrdu: boolean = false
): FAQItem[] {
  const cleanQuery = (query || '').trim().toLowerCase();

  // First filter by category if specified
  let list = FAQ_DATA;
  if (selectedCategory !== 'all') {
    list = list.filter((item) => item.category === selectedCategory);
  }

  if (!cleanQuery) {
    return list;
  }

  // Split query into individual search tokens
  const tokens = cleanQuery.split(/\s+/).filter((t) => t.length > 0);

  // Score each item
  const scoredItems: { item: FAQItem; score: number }[] = [];

  for (const item of list) {
    let score = 0;

    const qEn = item.question.toLowerCase();
    const qUr = item.questionUrdu.toLowerCase();
    const aEn = item.answer.toLowerCase();
    const aUr = item.answerUrdu.toLowerCase();
    const cEn = item.categoryName.toLowerCase();
    const cUr = item.categoryNameUrdu.toLowerCase();
    const keywords = item.keywords.map((k) => k.toLowerCase());

    for (const token of tokens) {
      // 1. Question Title Matches (Highest Priority)
      if (qEn.includes(token) || qUr.includes(token)) {
        score += 10;
        if (qEn.startsWith(token) || qUr.startsWith(token)) {
          score += 5; // Bonus for starting with query
        }
      }

      // 2. Keyword Matches
      if (keywords.some((k) => k.includes(token) || token.includes(k))) {
        score += 7;
      }

      // 3. Category Matches
      if (cEn.includes(token) || cUr.includes(token)) {
        score += 5;
      }

      // 4. Answer Body Matches
      if (aEn.includes(token) || aUr.includes(token)) {
        score += 3;
      }
    }

    if (score > 0) {
      scoredItems.push({ item, score });
    }
  }

  // Sort descending by relevance score
  scoredItems.sort((a, b) => b.score - a.score);

  return scoredItems.map((s) => s.item);
}
