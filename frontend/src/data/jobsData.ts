export interface JobWorker {
  id: string;
  name: string;
  nameUr: string;
  skill: string;
  skillUr: string;
  avatar: any;
  rating: number;
  reviewsCount: number;
  phone: string;
  isOnline: boolean;
}

export interface JobItem {
  id: string;
  chatId: string;
  title: string;
  titleUr: string;
  category: string;
  categoryUr: string;
  status: 'running' | 'completed' | 'cancelled';
  statusLabel: string;
  statusLabelUr: string;
  description: string;
  descriptionUr: string;
  address: string;
  addressUr: string;
  city: string;
  cityUr: string;
  date: string;
  time: string;
  price: string;
  worker: JobWorker;
}

export const ACTIVE_RUNNING_JOBS: JobItem[] = [
  {
    id: 'job-1',
    chatId: 'chat-1',
    title: 'Main Breaker & Short Circuit Repair',
    titleUr: 'مین بریکر اور شارٹ سرکٹ فالٹ',
    category: 'Electrician',
    categoryUr: 'الیکٹریشن',
    status: 'running',
    statusLabel: 'In Progress',
    statusLabelUr: 'کام جاری ہے',
    description:
      'Main circuit breaker trips repeatedly when heavy load starts. Inspection of DB box, tracing circuit faults and replacing the 63A main breaker.',
    descriptionUr:
      'مین بریکر بار بار ٹرپ کر رہا ہے، ڈی بی باکس چیک کرنا اور 63 ایمپیئر بریکر تبدیل کر کے وائرنگ شارٹ سرکٹ فالٹ دور کرنا۔',
    address: 'House 42, Block B, Model Town, Lahore',
    addressUr: 'مکان 42، بلاک بی، ماڈل ٹاؤن، لاہور',
    city: 'Lahore',
    cityUr: 'لاہور',
    date: 'Today, 25 Oct',
    time: '10:30 AM',
    price: 'Rs. 1,500',
    worker: {
      id: 'worker-1',
      name: 'Muhammad Tariq',
      nameUr: 'محمد طارق (الیکٹریشن)',
      skill: 'Master Electrician',
      skillUr: 'ماسٹر الیکٹریشن',
      avatar: require('../../assets/icons/worker.png'),
      rating: 4.9,
      reviewsCount: 128,
      phone: '+92 300 9876543',
      isOnline: true,
    },
  },
  {
    id: 'job-2',
    chatId: 'chat-2',
    title: 'AC Gas Refill & Deep Cleaning',
    titleUr: 'اے سی گیس ریفل اور سروس',
    category: 'AC Repair',
    categoryUr: 'اے سی سروس',
    status: 'running',
    statusLabel: 'On the Way',
    statusLabelUr: 'راستے میں ہے',
    description:
      '1.5 Ton Inverter AC not cooling properly. High pressure jet cleaning of both units and R410A refrigerant gas refilling to optimal pressure.',
    descriptionUr:
      'ڈیڑھ ٹن انورٹر اے سی ٹھنڈک نہیں کر رہا، انڈور اور آؤٹ ڈور یونٹ جیٹ واش سروس اور R410A گیس ریفلنگ۔',
    address: 'Apartment 304, Gulberg III, Lahore',
    addressUr: 'اپارٹمنٹ 304، گلبرگ 3، لاہور',
    city: 'Lahore',
    cityUr: 'لاہور',
    date: 'Today, 25 Oct',
    time: '11:00 AM',
    price: 'Rs. 3,800',
    worker: {
      id: 'worker-2',
      name: 'Rashid Ali',
      nameUr: 'راشد علی (اے سی سروس)',
      skill: 'HVAC / AC Specialist',
      skillUr: 'اے سی اسپیشلسٹ',
      avatar: require('../../assets/icons/worker.png'),
      rating: 4.8,
      reviewsCount: 94,
      phone: '+92 302 4447890',
      isOnline: true,
    },
  },
  {
    id: 'job-3',
    chatId: 'chat-3',
    title: 'Water Motor & Leakage Repair',
    titleUr: 'پانی موٹر اور پائپ لیکیج مرمت',
    category: 'Plumber',
    categoryUr: 'پلمبر',
    status: 'running',
    statusLabel: 'In Progress',
    statusLabelUr: 'کام جاری ہے',
    description:
      '1 HP underground water suction pump making loud bearing noise and mixer tap dripping in kitchen. New seal replacement and pipe joints fixing.',
    descriptionUr:
      '1 ہارس پاور پانی کی موٹر شور کر رہی ہے اور کچن کا مکسر نل ٹپک رہا ہے، واٹر سیل اور پائپ جوڑ مرمت۔',
    address: 'House 15, Sector C, DHA Phase 5, Lahore',
    addressUr: 'مکان 15، سیکٹر سی، ڈی ایچ اے فیز 5، لاہور',
    city: 'Lahore',
    cityUr: 'لاہور',
    date: 'Today, 25 Oct',
    time: '09:30 AM',
    price: 'Rs. 2,200',
    worker: {
      id: 'worker-3',
      name: 'Muhammad Zahid',
      nameUr: 'محمد زاہد (پلمبر)',
      skill: 'Senior Sanitary Plumber',
      skillUr: 'سینئر سینیٹری پلمبر',
      avatar: require('../../assets/icons/worker.png'),
      rating: 4.7,
      reviewsCount: 76,
      phone: '+92 304 8882345',
      isOnline: false,
    },
  },
];

export const COMPLETED_HISTORY_JOBS: JobItem[] = [
  {
    id: 'job-hist-1',
    chatId: 'history-1',
    title: 'Living Room WeatherSheet Paint',
    titleUr: 'ڈرائنگ روم پینٹ اور وال پالش',
    category: 'Painter',
    categoryUr: 'پینٹر',
    status: 'completed',
    statusLabel: 'Completed',
    statusLabelUr: 'مکمل شدہ',
    description:
      'Double coat WeatherSheet plastic emulsion paint on drawing room walls and ceiling putty polish finishing.',
    descriptionUr:
      'ڈرائنگ روم کی دیواروں پر ڈبل کوٹ ویدر شیٹ ایمولشن پینٹ اور چھت پر پٹین وال پالش فنشنگ۔',
    address: 'House 78, Block H, Johar Town, Lahore',
    addressUr: 'مکان 78، بلاک ایچ، جوہر ٹاؤن، لاہور',
    city: 'Lahore',
    cityUr: 'لاہور',
    date: '23 Oct 2026',
    time: '04:00 PM',
    price: 'Rs. 14,000',
    worker: {
      id: 'worker-hist-1',
      name: 'Kamran Haider',
      nameUr: 'کامران حیدر (پینٹر)',
      skill: 'Interior Painter',
      skillUr: 'انٹیرئیر پینٹر',
      avatar: require('../../assets/icons/worker.png'),
      rating: 5.0,
      reviewsCount: 64,
      phone: '+92 301 5556789',
      isOnline: false,
    },
  },
  {
    id: 'job-hist-2',
    chatId: 'history-2',
    title: 'Door Lock & Wooden Frame Fix',
    titleUr: 'دروازے کے لاک اور چوکھٹ مرمت',
    category: 'Carpenter',
    categoryUr: 'کارپینٹر',
    status: 'completed',
    statusLabel: 'Completed',
    statusLabelUr: 'مکمل شدہ',
    description:
      'Installation of heavy mortise door lock with master key system on main entrance and adjusting wooden cabinet doors.',
    descriptionUr:
      'مین گیٹ کے لکڑی کے دروازے پر نیا مورٹیز لاک لگانا اور کچن کیبنٹ کے قبضے درست کرنا۔',
    address: 'House 12, Allama Iqbal Town, Lahore',
    addressUr: 'مکان 12، علامہ اقبال ٹاؤن، لاہور',
    city: 'Lahore',
    cityUr: 'لاہور',
    date: '21 Oct 2026',
    time: '01:30 PM',
    price: 'Rs. 2,500',
    worker: {
      id: 'worker-hist-2',
      name: 'Noman Bashir',
      nameUr: 'نعمان بشیر (کارپینٹر)',
      skill: 'Furniture & Lock Specialist',
      skillUr: 'فرنیچر اور لاک اسپیشلسٹ',
      avatar: require('../../assets/icons/worker.png'),
      rating: 4.8,
      reviewsCount: 52,
      phone: '+92 305 2221144',
      isOnline: false,
    },
  },
  {
    id: 'job-hist-3',
    chatId: 'history-3',
    title: 'Ceiling Fan Installation & Wiring',
    titleUr: 'چھت کے پنکھے کی فٹنگ',
    category: 'Electrician',
    categoryUr: 'الیکٹریشن',
    status: 'completed',
    statusLabel: 'Completed',
    statusLabelUr: 'مکمل شدہ',
    description:
      'Assembling and mounting 3 Royal Deluxe ceiling fans with internal dimmer connection and balancing check.',
    descriptionUr:
      '3 رائل ڈیلکس پنکھوں کی فٹنگ، ڈمر کنکشن اور بیلنس چیکنگ کا کام۔',
    address: 'Flat 4B, Central Park, Model Town, Lahore',
    addressUr: 'فلیٹ 4 بی، سینٹرل پارک، ماڈل ٹاؤن، لاہور',
    city: 'Lahore',
    cityUr: 'لاہور',
    date: '15 Oct 2026',
    time: '05:45 PM',
    price: 'Rs. 1,800',
    worker: {
      id: 'worker-hist-3',
      name: 'Sajid Mehmood',
      nameUr: 'ساجد محمود (الیکٹریشن)',
      skill: 'Appliance Electrician',
      skillUr: 'اپلائنس الیکٹریشن',
      avatar: require('../../assets/icons/worker.png'),
      rating: 4.9,
      reviewsCount: 110,
      phone: '+92 300 7779911',
      isOnline: false,
    },
  },
];

export const cancelJobById = (jobId: string): boolean => {
  const index = ACTIVE_RUNNING_JOBS.findIndex((j) => j.id === jobId);
  if (index !== -1) {
    const [job] = ACTIVE_RUNNING_JOBS.splice(index, 1);
    job.status = 'cancelled';
    job.statusLabel = 'Cancelled';
    job.statusLabelUr = 'منسوخ شدہ';
    COMPLETED_HISTORY_JOBS.unshift(job);
    return true;
  }
  const hist = COMPLETED_HISTORY_JOBS.find((j) => j.id === jobId);
  if (hist) {
    hist.status = 'cancelled';
    hist.statusLabel = 'Cancelled';
    hist.statusLabelUr = 'منسوخ شدہ';
    return true;
  }
  return false;
};

export const completeJobById = (jobId: string): boolean => {
  const index = ACTIVE_RUNNING_JOBS.findIndex((j) => j.id === jobId);
  if (index !== -1) {
    const [job] = ACTIVE_RUNNING_JOBS.splice(index, 1);
    job.status = 'completed';
    job.statusLabel = 'Completed';
    job.statusLabelUr = 'مکمل شدہ';
    COMPLETED_HISTORY_JOBS.unshift(job);
    return true;
  }
  const hist = COMPLETED_HISTORY_JOBS.find((j) => j.id === jobId);
  if (hist) {
    hist.status = 'completed';
    hist.statusLabel = 'Completed';
    hist.statusLabelUr = 'مکمل شدہ';
    return true;
  }
  return false;
};

export interface JobWorkerMessage {
  id: string;
  workerId: string;
  workerName: string;
  workerNameUr: string;
  avatar: any;
  rating: number;
  reviewsCount: number;
  skill: string;
  skillUr: string;
  phone: string;
  isOnline: boolean;
  priceOffer: string;
  messageText: string;
  messageTextUr: string;
  timeAgo: string;
  timeAgoUr: string;
}

export interface PostedWaitingJobItem {
  id: string;
  title: string;
  titleUr: string;
  category: string;
  categoryUr: string;
  status: 'pending_worker';
  statusLabel: string;
  statusLabelUr: string;
  description: string;
  descriptionUr: string;
  address: string;
  addressUr: string;
  city: string;
  cityUr: string;
  date: string;
  time: string;
  estimatedBudget: string;
  offersCount: number;
  messages: JobWorkerMessage[];
}

export const POSTED_WAITING_JOBS: PostedWaitingJobItem[] = [
  {
    id: 'post-waiting-1',
    title: 'Kitchen Sink Leakage & Drain Pipe Fix',
    titleUr: 'کچن سنک لیکیج اور ڈرین پائپ کی مرمت',
    category: 'Plumber',
    categoryUr: 'پلمبر',
    status: 'pending_worker',
    statusLabel: 'Waiting for Worker',
    statusLabelUr: 'کاریگر کے منتظر',
    description:
      'Kitchen sink drain pipe joint is leaking badly, water pooling inside cabinet. Need immediate washer replacement and pipe sealing.',
    descriptionUr:
      'کچن سنک کا ڈرین پائپ لیکیج کر رہا ہے اور کیبنٹ میں پانی جمع ہو رہا ہے۔ واشر کی تبدیلی اور پائپ سیلنگ درکار ہے۔',
    address: 'House 24, Block D, Model Town, Lahore',
    addressUr: 'مکان 24، بلاک ڈی، ماڈل ٹاؤن، لاہور',
    city: 'Lahore',
    cityUr: 'لاہور',
    date: 'Today, 28 Oct',
    time: '02:00 PM',
    estimatedBudget: 'Rs. 1,000 - 1,800',
    offersCount: 3,
    messages: [
      {
        id: 'msg-w-1',
        workerId: 'worker-msg-1',
        workerName: 'Muhammad Tariq',
        workerNameUr: 'محمد طارق (پلمبر)',
        avatar: require('../../assets/icons/worker.png'),
        rating: 4.9,
        reviewsCount: 128,
        skill: 'Master Plumber',
        skillUr: 'ماسٹر پلمبر',
        phone: '+92 300 9876543',
        isOnline: true,
        priceOffer: 'Rs. 1,200',
        messageText:
          'Assalam o Alaikum, I am nearby in Model Town and have all PVC fittings with me. Can visit in 20 minutes.',
        messageTextUr:
          'السلام علیکم، میں ماڈل ٹاؤن میں ہی موجود ہوں اور تمام پی وی سی سامان پاس ہے۔ 20 منٹ میں پہنچ سکتا ہوں۔',
        timeAgo: '5 mins ago',
        timeAgoUr: '5 منٹ پہلے',
      },
      {
        id: 'msg-w-2',
        workerId: 'worker-msg-2',
        workerName: 'Bilal Ahmed',
        workerNameUr: 'بلال احمد (سینیٹری ایکسپرٹ)',
        avatar: require('../../assets/icons/worker.png'),
        rating: 4.8,
        reviewsCount: 95,
        skill: 'Sanitary & Drain Specialist',
        skillUr: 'سینیٹری و ڈرین اسپیشلسٹ',
        phone: '+92 302 1122334',
        isOnline: true,
        priceOffer: 'Rs. 1,000',
        messageText:
          'I can fix the sink leakage with high quality silicone seal and rubber washer. Ready to visit now.',
        messageTextUr:
          'میں بہترین سیلیکون اور ربڑ واشر کے ساتھ لیکیج فوری بند کر دوں گا۔ ابھی وزٹ کے لیے تیار ہوں۔',
        timeAgo: '12 mins ago',
        timeAgoUr: '12 منٹ پہلے',
      },
      {
        id: 'msg-w-3',
        workerId: 'worker-msg-3',
        workerName: 'Usman Ghani',
        workerNameUr: 'عثمان غنی (سینئر پلمبر)',
        avatar: require('../../assets/icons/worker.png'),
        rating: 4.7,
        reviewsCount: 72,
        skill: 'Pipework Expert',
        skillUr: 'پائپ ورک ایکسپرٹ',
        phone: '+92 304 5566778',
        isOnline: false,
        priceOffer: 'Rs. 1,400',
        messageText:
          'Will complete repair with 15 days service guarantee. Available at 03:00 PM today.',
        messageTextUr:
          '15 دن کی سروس گارنٹی کے ساتھ مکمل تسلی بخش کام ہو گا۔ آج سہ پہر 3 بجے دستیاب ہوں۔',
        timeAgo: '25 mins ago',
        timeAgoUr: '25 منٹ پہلے',
      },
    ],
  },
  {
    id: 'post-waiting-2',
    title: 'UPS Inverter Wiring & Battery Check',
    titleUr: 'یو پی ایس وائرنگ اور بیٹری سروس',
    category: 'Electrician',
    categoryUr: 'الیکٹریشن',
    status: 'pending_worker',
    statusLabel: 'Waiting for Worker',
    statusLabelUr: 'کاریگر کے منتظر',
    description:
      'UPS inverter not switching to battery mode during load shedding. Needs circuit inspection, relay check, and battery gravity test.',
    descriptionUr:
      'لوڈ شیڈنگ کے دوران یو پی ایس بیٹری پر شفٹ نہیں ہو رہا۔ ریلے چیک کرنا اور بیٹری ٹرمینلز کی صفائی درکار ہے۔',
    address: 'Street 8, Cavalry Ground, Lahore',
    addressUr: 'گلی 8، کیولری گراؤنڈ، لاہور',
    city: 'Lahore',
    cityUr: 'لاہور',
    date: 'Tomorrow, 29 Oct',
    time: '11:00 AM',
    estimatedBudget: 'Rs. 1,500 - 2,500',
    offersCount: 2,
    messages: [
      {
        id: 'msg-w-4',
        workerId: 'worker-msg-4',
        workerName: 'Kamran Electrician',
        workerNameUr: 'کامران الیکٹریشن',
        avatar: require('../../assets/icons/worker.png'),
        rating: 4.9,
        reviewsCount: 140,
        skill: 'UPS & Solar Tech',
        skillUr: 'یو پی ایس و سولر ٹیکنیشن',
        phone: '+92 301 7766554',
        isOnline: true,
        priceOffer: 'Rs. 1,500',
        messageText:
          'Assalam o Alaikum, looks like an inverter relay or fuse issue. I have testing meters and spare relays ready.',
        messageTextUr:
          'السلام علیکم، انورٹر ریلے یا فیوز کا مسئلہ ہو سکتا ہے۔ میرے پاس میٹر اور اسپیئر پارٹس تیار ہیں۔',
        timeAgo: '10 mins ago',
        timeAgoUr: '10 منٹ پہلے',
      },
      {
        id: 'msg-w-5',
        workerId: 'worker-msg-5',
        workerName: 'Sajid Mehmood',
        workerNameUr: 'ساجد محمود (الیکٹریشن)',
        avatar: require('../../assets/icons/worker.png'),
        rating: 4.8,
        reviewsCount: 88,
        skill: 'Appliance Electrician',
        skillUr: 'اپلائنس الیکٹریشن',
        phone: '+92 300 7779911',
        isOnline: false,
        priceOffer: 'Rs. 1,800',
        messageText:
          'Complete diagnostic of UPS charging and output. Can visit tomorrow morning as requested.',
        messageTextUr:
          'یو پی ایس چارجنگ اور آؤٹ پٹ کی مکمل جانچ کروں گا۔ کل صبح دیے گئے وقت پر وزٹ کر سکتا ہوں۔',
        timeAgo: '30 mins ago',
        timeAgoUr: '30 منٹ پہلے',
      },
    ],
  },
];

