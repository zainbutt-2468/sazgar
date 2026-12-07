import { ImageSourcePropType } from 'react-native';

export interface UserReviewItem {
  id: string;
  workerId: string;
  workerName: string;
  workerNameUr: string;
  workerSkill: string;
  workerSkillUr: string;
  workerAvatar: ImageSourcePropType;
  rating: number; // e.g. 5, 4.5, 4
  date: string;
  dateUr: string;
  serviceTitle: string;
  serviceTitleUr: string;
  tags?: string[];
  tagsUr?: string[];
  comment: string;
  commentUr: string;
}

export const INITIAL_USER_REVIEWS: UserReviewItem[] = [
  {
    id: 'rev-1',
    workerId: 'worker-hist-1',
    workerName: 'Kamran Haider',
    workerNameUr: 'کامران حیدر',
    workerSkill: 'Interior Painter',
    workerSkillUr: 'انٹیرئیر پینٹر',
    workerAvatar: require('../../assets/icons/worker.png'),
    rating: 5.0,
    date: '23 Oct 2026',
    dateUr: '23 اکتوبر 2026',
    serviceTitle: 'Living Room WeatherSheet Paint',
    serviceTitleUr: 'ڈرائنگ روم پینٹ اور وال پالش',
    tags: ['Excellent & Satisfying', 'Highly Recommended', 'Neat & Clean Job'],
    tagsUr: ['بہترین اور تسلی بخش کام', 'دوبارہ ضرور خدمت لوں گا', 'صاف ستھرا اور معیاری کام'],
    comment:
      'Kamran did an incredible job with the paint. Very neat, clean and respectful behaviour. Completely satisfied!',
    commentUr:
      'کامران بھائی نے بہت نفاست اور صفائی سے پینٹ کا کام مکمل کیا۔ رویہ بہت بااخلاق تھا، کام سے مکمل مطمئن ہوں۔',
  },
  {
    id: 'rev-2',
    workerId: 'worker-hist-2',
    workerName: 'Noman Bashir',
    workerNameUr: 'نعمان بشیر',
    workerSkill: 'Furniture & Lock Specialist',
    workerSkillUr: 'فرنیچر اور لاک اسپیشلسٹ',
    workerAvatar: require('../../assets/icons/worker.png'),
    rating: 5.0,
    date: '21 Oct 2026',
    dateUr: '21 اکتوبر 2026',
    serviceTitle: 'Door Lock & Wooden Frame Fix',
    serviceTitleUr: 'دروازے کے لاک اور چوکھٹ مرمت',
    tags: ['On Time & Punctual', 'Fair & Reasonable Price'],
    tagsUr: ['وقت کا پابند ورکر', 'مناسب اور منصفانہ اجرت'],
    comment:
      'Punctual and very skilled carpenter. Fixed the main door lock quickly and charges were completely fair.',
    commentUr:
      'وقت کے پابند اور انتہائی ماہر کاریگر ہیں۔ دروازے کا لاک تیزی سے ٹھیک کر دیا اور اجرت بھی بالکل مناسب تھی۔',
  },
  {
    id: 'rev-3',
    workerId: 'worker-hist-3',
    workerName: 'Sajid Mehmood',
    workerNameUr: 'ساجد محمود',
    workerSkill: 'Appliance Electrician',
    workerSkillUr: 'اپلائنس الیکٹریشن',
    workerAvatar: require('../../assets/icons/worker.png'),
    rating: 4.8,
    date: '15 Oct 2026',
    dateUr: '15 اکتوبر 2026',
    serviceTitle: 'Ceiling Fan Installation & Wiring',
    serviceTitleUr: 'چھت کے پنکھے کی فٹنگ',
    tags: ['Skilled & Professional', 'Excellent & Satisfying'],
    tagsUr: ['ماہر اور بااخلاق رویہ', 'بہترین اور تسلی بخش کام'],
    comment:
      'Great electrician. Assembled and mounted 3 ceiling fans without any hassle. Balanced them nicely.',
    commentUr:
      'بہترین الیکٹریشن ہیں۔ 3 چھت کے پنکھے بغیر کسی مسئلے کے فٹ کیے اور بیلنس بھی بالکل درست کیا۔',
  },
  {
    id: 'rev-4',
    workerId: 'worker-1',
    workerName: 'Rashid Khan',
    workerNameUr: 'راشد خان',
    workerSkill: 'Certified Electrician',
    workerSkillUr: 'سرٹیفائیڈ الیکٹریشن',
    workerAvatar: require('../../assets/icons/worker.png'),
    rating: 5.0,
    date: '10 Oct 2026',
    dateUr: '10 اکتوبر 2026',
    serviceTitle: 'Main Breaker Short Circuit Repair',
    serviceTitleUr: 'مین بریکر اور شارٹ سرکٹ فالٹ',
    tags: ['On Time & Punctual', 'Highly Recommended'],
    tagsUr: ['وقت کا پابند ورکر', 'دوبارہ ضرور خدمت لوں گا'],
    comment:
      'Reached on time and diagnosed the trip issue in 10 minutes. Extremely reliable person.',
    commentUr:
      'بالکل وقت پر پہنچے اور صرف 10 منٹ میں ٹرپ ہونے کا مسئلہ تلاش کر کے حل کر دیا۔ بہت قابلِ اعتماد ورکر۔',
  },
  {
    id: 'rev-5',
    workerId: 'worker-2',
    workerName: 'Tariq Mehmood',
    workerNameUr: 'طارق محمود',
    workerSkill: 'Master Plumber',
    workerSkillUr: 'ماسٹر پلمبر',
    workerAvatar: require('../../assets/icons/worker.png'),
    rating: 4.5,
    date: '02 Oct 2026',
    dateUr: '02 اکتوبر 2026',
    serviceTitle: 'Bathroom Water Mixer & Pipeline Leak',
    serviceTitleUr: 'باتھ روم پائپ لیکج اور مکسر فٹنگ',
    tags: ['Neat & Clean Job', 'Fair & Reasonable Price'],
    tagsUr: ['صاف ستھرا اور معیاری کام', 'مناسب اور منصفانہ اجرت'],
    comment:
      'Fixed concealed pipe leakage cleanly without damaging extra tiles. Very satisfied with his plumbing work.',
    commentUr:
      'دیوار کے اندر کی پائپ لائن لیکج کو بنا ٹائلز توڑے کمال صفائی سے ٹھیک کیا۔ پلمبنگ کے کام سے بہت خوش ہوں۔',
  },
];

export const USER_REVIEWS: UserReviewItem[] = [...INITIAL_USER_REVIEWS];

export const addUserReview = (newReview: Omit<UserReviewItem, 'id'>): UserReviewItem => {
  const item: UserReviewItem = {
    ...newReview,
    id: `rev-${Date.now()}`,
  };
  USER_REVIEWS.unshift(item);
  return item;
};
