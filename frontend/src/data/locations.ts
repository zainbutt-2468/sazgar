export interface Province {
  id: string;
  name: string;
  nameUrdu: string;
}

export interface City {
  id: string;
  name: string;
  nameUrdu: string;
  provinceId: string;
  provinceName: string;
  provinceNameUrdu: string;
  isPopular?: boolean;
}

export const PROVINCES: Province[] = [
  { id: 'punjab', name: 'Punjab', nameUrdu: 'پنجاب' },
  { id: 'sindh', name: 'Sindh', nameUrdu: 'سندھ' },
  { id: 'kpk', name: 'Khyber Pakhtunkhwa', nameUrdu: 'خیبر پختونخوا' },
  { id: 'balochistan', name: 'Balochistan', nameUrdu: 'بلوچستان' },
  { id: 'islamabad', name: 'Islamabad Capital Territory', nameUrdu: 'وفاقی دارالحکومت اسلام آباد' },
  { id: 'ajk', name: 'Azad Jammu & Kashmir', nameUrdu: 'آزاد کشمیر' },
  { id: 'gb', name: 'Gilgit-Baltistan', nameUrdu: 'گلگت بلتستان' },
];

export const CITIES: City[] = [
  // ---------------- Punjab ----------------
  { id: 'lahore', name: 'Lahore', nameUrdu: 'لاہور', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب', isPopular: true },
  { id: 'faisalabad', name: 'Faisalabad', nameUrdu: 'فیصل آباد', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب', isPopular: true },
  { id: 'rawalpindi', name: 'Rawalpindi', nameUrdu: 'راولپنڈی', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب', isPopular: true },
  { id: 'gujranwala', name: 'Gujranwala', nameUrdu: 'گوجرانوالہ', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب', isPopular: true },
  { id: 'multan', name: 'Multan', nameUrdu: 'ملتان', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب', isPopular: true },
  { id: 'sialkot', name: 'Sialkot', nameUrdu: 'سیالکوٹ', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب', isPopular: true },
  { id: 'bahawalpur', name: 'Bahawalpur', nameUrdu: 'بہاولپور', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'sargodha', name: 'Sargodha', nameUrdu: 'سرگودھا', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'gujrat', name: 'Gujrat', nameUrdu: 'گجرات', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'sheikhupura', name: 'Sheikhupura', nameUrdu: 'شیخوپورہ', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'kasur', name: 'Kasur', nameUrdu: 'قصور', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'rahim-yar-khan', name: 'Rahim Yar Khan', nameUrdu: 'رحیم یار خان', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'sahiwal', name: 'Sahiwal', nameUrdu: 'ساہیوال', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'okara', name: 'Okara', nameUrdu: 'اوکاڑہ', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'jhang', name: 'Jhang', nameUrdu: 'جھنگ', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'chiniot', name: 'Chiniot', nameUrdu: 'چنیوٹ', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'toba-tek-singh', name: 'Toba Tek Singh', nameUrdu: 'ٹوبہ ٹیک سنگھ', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'wazirabad', name: 'Wazirabad', nameUrdu: 'وزیر آباد', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'narowal', name: 'Narowal', nameUrdu: 'نارووال', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'mandi-bahauddin', name: 'Mandi Bahauddin', nameUrdu: 'منڈی بہاؤالدین', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'hafizabad', name: 'Hafizabad', nameUrdu: 'حافظ آباد', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'nankana-sahib', name: 'Nankana Sahib', nameUrdu: 'ننکانہ صاحب', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'murree', name: 'Murree', nameUrdu: 'مری', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'attock', name: 'Attock', nameUrdu: 'اٹک', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'chakwal', name: 'Chakwal', nameUrdu: 'چکوال', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'talagang', name: 'Talagang', nameUrdu: 'تلہ گنگ', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'jhelum', name: 'Jhelum', nameUrdu: 'جہلم', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'khanewal', name: 'Khanewal', nameUrdu: 'خانیوال', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'vehari', name: 'Vehari', nameUrdu: 'وہاڑی', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'lodhran', name: 'Lodhran', nameUrdu: 'لودھراں', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'bahawalnagar', name: 'Bahawalnagar', nameUrdu: 'بہاولنگر', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'pakpattan', name: 'Pakpattan', nameUrdu: 'پاکپتن', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'khushab', name: 'Khushab', nameUrdu: 'خوشاب', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'mianwali', name: 'Mianwali', nameUrdu: 'میانوالی', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'bhakkar', name: 'Bhakkar', nameUrdu: 'بھکر', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'dera-ghazi-khan', name: 'Dera Ghazi Khan', nameUrdu: 'ڈیرہ غازی خان', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'taunsa', name: 'Taunsa Sharif', nameUrdu: 'تونسہ شریف', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'muzaffargarh', name: 'Muzaffargarh', nameUrdu: 'مظفر گڑھ', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'kot-addu', name: 'Kot Addu', nameUrdu: 'کوٹ ادو', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'layyah', name: 'Layyah', nameUrdu: 'لیہ', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },
  { id: 'rajanpur', name: 'Rajanpur', nameUrdu: 'راجن پور', provinceId: 'punjab', provinceName: 'Punjab', provinceNameUrdu: 'پنجاب' },

  // ---------------- Sindh ----------------
  { id: 'karachi', name: 'Karachi', nameUrdu: 'کراچی', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ', isPopular: true },
  { id: 'hyderabad', name: 'Hyderabad', nameUrdu: 'حیدرآباد', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ', isPopular: true },
  { id: 'sukkur', name: 'Sukkur', nameUrdu: 'سکھر', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ', isPopular: true },
  { id: 'larkana', name: 'Larkana', nameUrdu: 'لاڑکانہ', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },
  { id: 'nawabshah', name: 'Nawabshah', nameUrdu: 'نوابشاہ', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },
  { id: 'mirpur-khas', name: 'Mirpur Khas', nameUrdu: 'میرپور خاص', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },
  { id: 'jamshoro', name: 'Jamshoro', nameUrdu: 'جامشورو', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },
  { id: 'dadu', name: 'Dadu', nameUrdu: 'دادو', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },
  { id: 'matiari', name: 'Matiari', nameUrdu: 'مٹیاری', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },
  { id: 'tando-allahyar', name: 'Tando Allahyar', nameUrdu: 'ٹنڈو الہ یار', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },
  { id: 'tando-muhammad-khan', name: 'Tando Muhammad Khan', nameUrdu: 'ٹنڈو محمد خان', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },
  { id: 'badin', name: 'Badin', nameUrdu: 'بدین', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },
  { id: 'thatta', name: 'Thatta', nameUrdu: 'ٹھٹھہ', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },
  { id: 'sujawal', name: 'Sujawal', nameUrdu: 'سجاول', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },
  { id: 'ghotki', name: 'Ghotki', nameUrdu: 'گھوٹکی', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },
  { id: 'khairpur', name: 'Khairpur', nameUrdu: 'خیرپور', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },
  { id: 'naushahro-feroze', name: 'Naushahro Feroze', nameUrdu: 'نوشہرو فیروز', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },
  { id: 'sanghar', name: 'Sanghar', nameUrdu: 'سانگھڑ', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },
  { id: 'umerkot', name: 'Umerkot', nameUrdu: 'عمرکوٹ', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },
  { id: 'tharparkar', name: 'Tharparkar (Mithi)', nameUrdu: 'تھرپارکر (مٹھی)', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },
  { id: 'qambar-shahdadkot', name: 'Qambar Shahdadkot', nameUrdu: 'قنبر شہدادکوٹ', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },
  { id: 'shikarpur', name: 'Shikarpur', nameUrdu: 'شکارپور', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },
  { id: 'jacobabad', name: 'Jacobabad', nameUrdu: 'جیکب آباد', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },
  { id: 'kashmore', name: 'Kashmore', nameUrdu: 'کشمور', provinceId: 'sindh', provinceName: 'Sindh', provinceNameUrdu: 'سندھ' },

  // ---------------- KPK (Khyber Pakhtunkhwa) ----------------
  { id: 'peshawar', name: 'Peshawar', nameUrdu: 'پشاور', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا', isPopular: true },
  { id: 'mardan', name: 'Mardan', nameUrdu: 'مردان', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا', isPopular: true },
  { id: 'abbottabad', name: 'Abbottabad', nameUrdu: 'ایبٹ آباد', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا', isPopular: true },
  { id: 'swat', name: 'Swat (Mingora)', nameUrdu: 'سوات (مینگورہ)', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'charsadda', name: 'Charsadda', nameUrdu: 'چارسدہ', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'nowshera', name: 'Nowshera', nameUrdu: 'نوشہرہ', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'swabi', name: 'Swabi', nameUrdu: 'صوابی', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'kohat', name: 'Kohat', nameUrdu: 'کوہاٹ', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'hangu', name: 'Hangu', nameUrdu: 'ہنگو', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'karak', name: 'Karak', nameUrdu: 'کرک', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'bannu', name: 'Bannu', nameUrdu: 'بنوں', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'lakki-marwat', name: 'Lakki Marwat', nameUrdu: 'لکی مروت', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'dera-ismail-khan', name: 'Dera Ismail Khan', nameUrdu: 'ڈیرہ اسماعیل خان', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'tank', name: 'Tank', nameUrdu: 'ٹانک', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'haripur', name: 'Haripur', nameUrdu: 'ہری پور', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'mansehra', name: 'Mansehra', nameUrdu: 'مانسہرہ', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'battagram', name: 'Battagram', nameUrdu: 'بٹگرام', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'torghar', name: 'Torghar', nameUrdu: 'تورغر', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'kohistan', name: 'Kohistan (Dasu)', nameUrdu: 'کوہستان (داسو)', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'shangla', name: 'Shangla (Alpuri)', nameUrdu: 'شانگلہ (الپوری)', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'buner', name: 'Buner (Daggar)', nameUrdu: 'بونیر (ڈگر)', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'malakand', name: 'Malakand (Batkhela)', nameUrdu: 'مالاکنڈ (بٹ خیلہ)', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'lower-dir', name: 'Lower Dir (Timergara)', nameUrdu: 'دیر زیریں (تیمرگرہ)', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'upper-dir', name: 'Upper Dir', nameUrdu: 'دیر بالا', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'chitral', name: 'Chitral', nameUrdu: 'چترال', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'bajaur', name: 'Bajaur (Khar)', nameUrdu: 'باجوڑ (خار)', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'mohmand', name: 'Mohmand (Ghalanai)', nameUrdu: 'مہمند (غلنئی)', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'khyber', name: 'Khyber (Landi Kotal)', nameUrdu: 'خیبر (لنڈی کوتل)', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'kurram', name: 'Kurram (Parachinar)', nameUrdu: 'کرم (پاراچنار)', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'north-waziristan', name: 'North Waziristan (Miranshah)', nameUrdu: 'شمالی وزیرستان (میرانشاہ)', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },
  { id: 'south-waziristan', name: 'South Waziristan (Wana)', nameUrdu: 'جنوبی وزیرستان (وانا)', provinceId: 'kpk', provinceName: 'Khyber Pakhtunkhwa', provinceNameUrdu: 'خیبر پختونخوا' },

  // ---------------- Balochistan ----------------
  { id: 'quetta', name: 'Quetta', nameUrdu: 'کوئٹہ', provinceId: 'balochistan', provinceName: 'Balochistan', provinceNameUrdu: 'بلوچستان', isPopular: true },
  { id: 'gwadar', name: 'Gwadar', nameUrdu: 'گوادر', provinceId: 'balochistan', provinceName: 'Balochistan', provinceNameUrdu: 'بلوچستان', isPopular: true },
  { id: 'turbat', name: 'Turbat (Kech)', nameUrdu: 'تربت (کیچ)', provinceId: 'balochistan', provinceName: 'Balochistan', provinceNameUrdu: 'بلوچستان' },
  { id: 'khuzdar', name: 'Khuzdar', nameUrdu: 'خضدار', provinceId: 'balochistan', provinceName: 'Balochistan', provinceNameUrdu: 'بلوچستان' },
  { id: 'hub', name: 'Hub', nameUrdu: 'حب', provinceId: 'balochistan', provinceName: 'Balochistan', provinceNameUrdu: 'بلوچستان' },
  { id: 'chaman', name: 'Chaman', nameUrdu: 'چمن', provinceId: 'balochistan', provinceName: 'Balochistan', provinceNameUrdu: 'بلوچستان' },
  { id: 'sibi', name: 'Sibi', nameUrdu: 'سبی', provinceId: 'balochistan', provinceName: 'Balochistan', provinceNameUrdu: 'بلوچستان' },
  { id: 'ziarat', name: 'Ziarat', nameUrdu: 'زیارت', provinceId: 'balochistan', provinceName: 'Balochistan', provinceNameUrdu: 'بلوچستان' },
  { id: 'loralai', name: 'Loralai', nameUrdu: 'لورالائی', provinceId: 'balochistan', provinceName: 'Balochistan', provinceNameUrdu: 'بلوچستان' },
  { id: 'zhob', name: 'Zhob', nameUrdu: 'ژوب', provinceId: 'balochistan', provinceName: 'Balochistan', provinceNameUrdu: 'بلوچستان' },
  { id: 'pishin', name: 'Pishin', nameUrdu: 'پشین', provinceId: 'balochistan', provinceName: 'Balochistan', provinceNameUrdu: 'بلوچستان' },
  { id: 'mastung', name: 'Mastung', nameUrdu: 'مستونگ', provinceId: 'balochistan', provinceName: 'Balochistan', provinceNameUrdu: 'بلوچستان' },
  { id: 'kalat', name: 'Kalat', nameUrdu: 'قلات', provinceId: 'balochistan', provinceName: 'Balochistan', provinceNameUrdu: 'بلوچستان' },
  { id: 'lasbela', name: 'Lasbela (Uthal)', nameUrdu: 'لسبیلہ (اوتھل)', provinceId: 'balochistan', provinceName: 'Balochistan', provinceNameUrdu: 'بلوچستان' },
  { id: 'panjgur', name: 'Panjgur', nameUrdu: 'پنجگور', provinceId: 'balochistan', provinceName: 'Balochistan', provinceNameUrdu: 'بلوچستان' },
  { id: 'dera-bugti', name: 'Dera Bugti', nameUrdu: 'ڈیرہ بگٹی', provinceId: 'balochistan', provinceName: 'Balochistan', provinceNameUrdu: 'بلوچستان' },
  { id: 'jafarabad', name: 'Jafarabad (Dera Allah Yar)', nameUrdu: 'جعفر آباد', provinceId: 'balochistan', provinceName: 'Balochistan', provinceNameUrdu: 'بلوچستان' },
  { id: 'usta-muhammad', name: 'Usta Muhammad', nameUrdu: 'استا محمد', provinceId: 'balochistan', provinceName: 'Balochistan', provinceNameUrdu: 'بلوچستان' },
  { id: 'nasirabad', name: 'Nasirabad (Dera Murad Jamali)', nameUrdu: 'نصیر آباد', provinceId: 'balochistan', provinceName: 'Balochistan', provinceNameUrdu: 'بلوچستان' },

  // ---------------- Islamabad ----------------
  { id: 'islamabad', name: 'Islamabad', nameUrdu: 'اسلام آباد', provinceId: 'islamabad', provinceName: 'Islamabad Capital Territory', provinceNameUrdu: 'وفاقی دارالحکومت اسلام آباد', isPopular: true },

  // ---------------- Azad Jammu & Kashmir (AJK) ----------------
  { id: 'muzaffarabad', name: 'Muzaffarabad', nameUrdu: 'مظفر آباد', provinceId: 'ajk', provinceName: 'Azad Jammu & Kashmir', provinceNameUrdu: 'آزاد کشمیر', isPopular: true },
  { id: 'mirpur-ajk', name: 'Mirpur (AJK)', nameUrdu: 'میرپور (آزاد کشمیر)', provinceId: 'ajk', provinceName: 'Azad Jammu & Kashmir', provinceNameUrdu: 'آزاد کشمیر', isPopular: true },
  { id: 'rawalakot', name: 'Rawalakot (Poonch)', nameUrdu: 'راولا کوٹ (پونچھ)', provinceId: 'ajk', provinceName: 'Azad Jammu & Kashmir', provinceNameUrdu: 'آزاد کشمیر' },
  { id: 'kotli', name: 'Kotli', nameUrdu: 'کوٹلی', provinceId: 'ajk', provinceName: 'Azad Jammu & Kashmir', provinceNameUrdu: 'آزاد کشمیر' },
  { id: 'bhimber', name: 'Bhimber', nameUrdu: 'بھمبر', provinceId: 'ajk', provinceName: 'Azad Jammu & Kashmir', provinceNameUrdu: 'آزاد کشمیر' },
  { id: 'bagh', name: 'Bagh', nameUrdu: 'باغ', provinceId: 'ajk', provinceName: 'Azad Jammu & Kashmir', provinceNameUrdu: 'آزاد کشمیر' },
  { id: 'neelum', name: 'Neelum Valley (Athmuqam)', nameUrdu: 'وادی نیلم (اٹھمقام)', provinceId: 'ajk', provinceName: 'Azad Jammu & Kashmir', provinceNameUrdu: 'آزاد کشمیر' },
  { id: 'hattian-bala', name: 'Hattian Bala', nameUrdu: 'ہٹیاں بالا', provinceId: 'ajk', provinceName: 'Azad Jammu & Kashmir', provinceNameUrdu: 'آزاد کشمیر' },
  { id: 'haveli', name: 'Haveli (Forward Kahuta)', nameUrdu: 'حویلی (فارورڈ کہوٹہ)', provinceId: 'ajk', provinceName: 'Azad Jammu & Kashmir', provinceNameUrdu: 'آزاد کشمیر' },
  { id: 'sudhanoti', name: 'Sudhanoti (Pallandri)', nameUrdu: 'سدھنوتی (پلندری)', provinceId: 'ajk', provinceName: 'Azad Jammu & Kashmir', provinceNameUrdu: 'آزاد کشمیر' },

  // ---------------- Gilgit-Baltistan (GB) ----------------
  { id: 'gilgit', name: 'Gilgit', nameUrdu: 'گلگت', provinceId: 'gb', provinceName: 'Gilgit-Baltistan', provinceNameUrdu: 'گلگت بلتستان', isPopular: true },
  { id: 'skardu', name: 'Skardu', nameUrdu: 'سکردو', provinceId: 'gb', provinceName: 'Gilgit-Baltistan', provinceNameUrdu: 'گلگت بلتستان', isPopular: true },
  { id: 'hunza', name: 'Hunza (Aliabad)', nameUrdu: 'ہنزہ (علی آباد)', provinceId: 'gb', provinceName: 'Gilgit-Baltistan', provinceNameUrdu: 'گلگت بلتستان' },
  { id: 'chilas', name: 'Chilas (Diamer)', nameUrdu: 'چلاس (دیامر)', provinceId: 'gb', provinceName: 'Gilgit-Baltistan', provinceNameUrdu: 'گلگت بلتستان' },
  { id: 'ghizer', name: 'Ghizer (Gahkuch)', nameUrdu: 'غذر (گاہکوچ)', provinceId: 'gb', provinceName: 'Gilgit-Baltistan', provinceNameUrdu: 'گلگت بلتستان' },
  { id: 'khaplu', name: 'Khaplu (Ghanche)', nameUrdu: 'خپلو (گانچھے)', provinceId: 'gb', provinceName: 'Gilgit-Baltistan', provinceNameUrdu: 'گلگت بلتستان' },
  { id: 'astore', name: 'Astore', nameUrdu: 'استور', provinceId: 'gb', provinceName: 'Gilgit-Baltistan', provinceNameUrdu: 'گلگت بلتستان' },
  { id: 'nagar', name: 'Nagar', nameUrdu: 'نگر', provinceId: 'gb', provinceName: 'Gilgit-Baltistan', provinceNameUrdu: 'گلگت بلتستان' },
  { id: 'shigar', name: 'Shigar', nameUrdu: 'شگر', provinceId: 'gb', provinceName: 'Gilgit-Baltistan', provinceNameUrdu: 'گلگت بلتستان' },
];

export const getPopularCities = (): City[] => {
  return CITIES.filter((c) => c.isPopular);
};

export const getCitiesByProvince = (provinceId: string): City[] => {
  if (provinceId === 'all') return CITIES;
  return CITIES.filter((c) => c.provinceId === provinceId);
};

export const searchCities = (query: string): City[] => {
  if (!query || !query.trim()) return CITIES;
  const q = query.trim().toLowerCase();
  return CITIES.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.nameUrdu.includes(q) ||
      c.provinceName.toLowerCase().includes(q) ||
      c.provinceNameUrdu.includes(q)
  );
};

export const getLocationNameUrdu = (
  cityName?: string,
  provinceName?: string
): { cityUrdu: string; provinceUrdu: string } => {
  const cNorm = (cityName || '').trim().toLowerCase();
  const pNorm = (provinceName || '').trim().toLowerCase();

  const cityMatch = CITIES.find((c) => c.name.toLowerCase() === cNorm);
  const provMatch = PROVINCES.find(
    (p) => p.name.toLowerCase() === pNorm || p.id.toLowerCase() === pNorm
  );

  return {
    cityUrdu: cityMatch?.nameUrdu || (cNorm === 'lahore' ? 'لاہور' : cityName || 'لاہور'),
    provinceUrdu: provMatch?.nameUrdu || (pNorm === 'punjab' ? 'پنجاب' : provinceName || 'پنجاب'),
  };
};

