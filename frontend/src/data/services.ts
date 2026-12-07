import { Ionicons } from '@expo/vector-icons';

export interface ServiceCategory {
  id: string;
  name: string;
  nameUrdu: string;
  icon: keyof typeof Ionicons.glyphMap;
  description: string;
  descriptionUrdu: string;
  averageRate: string;
  popular?: boolean;
}

export const SERVICES: ServiceCategory[] = [
  {
    id: 'electrician',
    name: 'Electrician',
    nameUrdu: 'الیکٹریشن / بجلی والا',
    icon: 'flash-outline',
    description: 'Wiring, circuit breaker repair, UPS/solar installation, switches & fans',
    descriptionUrdu: 'گھریلو و کمرشل وائرنگ، یو پی ایس اور سولر انورٹر، پنکھے اور لائٹس کی مرمت',
    averageRate: 'Rs. 700 - 1,500',
    popular: true,
  },
  {
    id: 'plumber',
    name: 'Plumber',
    nameUrdu: 'پلمبر / نل ساز',
    icon: 'water-outline',
    description: 'Pipe leakage, water motor repair, sanitary installation & geyser service',
    descriptionUrdu: 'پائپ لیکیج، واٹر پمپ موٹر، سینیٹری فٹنگ، گیزر ریپیئر اور انسٹالیشن',
    averageRate: 'Rs. 800 - 2,000',
    popular: true,
  },
  {
    id: 'ac-technician',
    name: 'AC Technician',
    nameUrdu: 'اے سی ٹیکنیشن',
    icon: 'snow-outline',
    description: 'Inverter AC service, gas refilling, installation, leakage & cooling repair',
    descriptionUrdu: 'انورٹر اے سی سروس، گیس چارجنگ، فٹنگ، ان انسٹال اور کولنگ فالٹ',
    averageRate: 'Rs. 1,500 - 3,500',
    popular: true,
  },
  {
    id: 'carpenter',
    name: 'Carpenter',
    nameUrdu: 'کارپینٹر / بڑھئی',
    icon: 'hammer-outline',
    description: 'Furniture repair, door locks, cabinets, polish & custom woodwork',
    descriptionUrdu: 'فرنیچر مرمت، دروازے کے تالے، کچن کیبنٹ، پالش اور لکڑی کا کام',
    averageRate: 'Rs. 900 - 2,500',
    popular: true,
  },
  {
    id: 'painter',
    name: 'Painter',
    nameUrdu: 'پینٹر / رنگ ساز',
    icon: 'color-palette-outline',
    description: 'Interior & exterior wall paint, putty, texture, polishing & weather sheet',
    descriptionUrdu: 'اندرونی و بیرونی دیواروں کا پینٹ، ڈسٹیمپر، وال پٹین اور ٹیکسچر',
    averageRate: 'Rs. 1,000 - 2,500 / day',
    popular: true,
  },
  {
    id: 'appliance-repair',
    name: 'Appliance Repair',
    nameUrdu: 'ہوم اپلائنس ریپیئر',
    icon: 'tv-outline',
    description: 'Washing machine, refrigerator, microwave oven & water dispenser repair',
    descriptionUrdu: 'واشنگ مشین، فریج، مائیکرو ویو اوون اور واٹر ڈسپنسر کی مرمت',
    averageRate: 'Rs. 800 - 2,000',
  },
  {
    id: 'home-cleaning',
    name: 'Home Cleaning',
    nameUrdu: 'گھریلو صفائی',
    icon: 'sparkles-outline',
    description: 'Deep house cleaning, sofa/carpet washing, kitchen degreasing & water tank cleaning',
    descriptionUrdu: 'مکمل گھر کی صفائی، صوفہ و قالین واش، کچن اور پانی کے ٹینک کی صفائی',
    averageRate: 'Rs. 1,500 - 4,000',
  },
  {
    id: 'mason',
    name: 'Mason (Raj Mistri)',
    nameUrdu: 'راج مستری / معمار',
    icon: 'business-outline',
    description: 'Brickwork, plaster, concrete, wall foundation & renovation work',
    descriptionUrdu: 'اینٹوں کی چنائی، سیمنٹ پلستر، کنکریٹ، بنیاد اور تعمیراتی کام',
    averageRate: 'Rs. 1,800 - 3,000 / day',
    popular: true,
  },
  {
    id: 'mechanic',
    name: 'Mechanic',
    nameUrdu: 'آٹو مکینک',
    icon: 'car-sport-outline',
    description: 'Motorcycle & car mechanical repair, tuning, brakes & engine troubleshooting',
    descriptionUrdu: 'موٹر سائیکل اور گاڑی کی مکینیکل مرمت، ٹیوننگ، بریک اور انجن فالٹ',
    averageRate: 'Rs. 600 - 2,500',
  },

];

export const getAllServices = (): ServiceCategory[] => {
  return SERVICES;
};

export const getServiceById = (id: string): ServiceCategory | undefined => {
  return SERVICES.find((s) => s.id === id);
};

export const getPopularServices = (): ServiceCategory[] => {
  return SERVICES.filter((s) => s.popular);
};

export const searchServices = (query: string): ServiceCategory[] => {
  if (!query || !query.trim()) return SERVICES;
  const q = query.trim().toLowerCase();
  return SERVICES.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.nameUrdu.includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.descriptionUrdu.includes(q)
  );
};

