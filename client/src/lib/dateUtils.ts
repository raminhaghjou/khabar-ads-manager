import { jd2gy, gy2jd } from 'jalaali-js';

/**
 * تبدیل تاریخ میلادی (YYYY-MM-DD) به شمسی (YYYY-MM-DD)
 */
export function gregorianToJalali(gregorianDate: string): string {
  try {
    const [year, month, day] = gregorianDate.split('-').map(Number);
    const [jYear, jMonth, jDay] = gy2jd(year, month, day);
    
    return `${jYear}-${String(jMonth).padStart(2, '0')}-${String(jDay).padStart(2, '0')}`;
  } catch (error) {
    console.error('Error converting date:', error);
    return gregorianDate;
  }
}

/**
 * تبدیل تاریخ شمسی (YYYY-MM-DD) به میلادی (YYYY-MM-DD)
 */
export function jalaliToGregorian(jalaliDate: string): string {
  try {
    const [year, month, day] = jalaliDate.split('-').map(Number);
    const [gYear, gMonth, gDay] = jd2gy(year, month, day);
    
    return `${gYear}-${String(gMonth).padStart(2, '0')}-${String(gDay).padStart(2, '0')}`;
  } catch (error) {
    console.error('Error converting date:', error);
    return jalaliDate;
  }
}

/**
 * فرمت‌کردن تاریخ شمسی برای نمایش
 * مثال: 1403-08-31 -> ۱۴۰۳/۸/۳۱
 */
export function formatJalaliDate(jalaliDate: string): string {
  try {
    const [year, month, day] = jalaliDate.split('-').map(Number);
    const persianYear = toPersianNumbers(year.toString());
    const persianMonth = toPersianNumbers(month.toString());
    const persianDay = toPersianNumbers(day.toString());
    
    return `${persianYear}/${persianMonth}/${persianDay}`;
  } catch (error) {
    console.error('Error formatting date:', error);
    return jalaliDate;
  }
}

/**
 * تبدیل اعداد انگلیسی به فارسی
 */
export function toPersianNumbers(str: string): string {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return str.replace(/\d/g, (digit) => persianDigits[parseInt(digit)]);
}

/**
 * تبدیل اعداد فارسی به انگلیسی
 */
export function toEnglishNumbers(str: string): string {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  
  let result = str;
  
  // تبدیل اعداد فارسی
  persianDigits.forEach((digit, index) => {
    result = result.replace(new RegExp(digit, 'g'), index.toString());
  });
  
  // تبدیل اعداد عربی
  arabicDigits.forEach((digit, index) => {
    result = result.replace(new RegExp(digit, 'g'), index.toString());
  });
  
  return result;
}

/**
 * دریافت نام ماه شمسی
 */
export function getJalaliMonthName(month: number): string {
  const monthNames = [
    'فروردین',
    'اردیبهشت',
    'خرداد',
    'تیر',
    'مرداد',
    'شهریور',
    'مهر',
    'آبان',
    'آذر',
    'دی',
    'بهمن',
    'اسفند',
  ];
  
  return monthNames[month - 1] || '';
}

/**
 * دریافت نام روز هفته
 */
export function getDayName(date: Date): string {
  const dayNames = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه', 'شنبه'];
  return dayNames[date.getDay()];
}

/**
 * فرمت‌کردن تاریخ شمسی کامل برای نمایش
 * مثال: 1403-08-31 -> ۱۴۰۳/۸/۳۱ (فروردین)
 */
export function formatFullJalaliDate(jalaliDate: string): string {
  try {
    const [year, month, day] = jalaliDate.split('-').map(Number);
    const monthName = getJalaliMonthName(month);
    const persianYear = toPersianNumbers(year.toString());
    const persianMonth = toPersianNumbers(month.toString());
    const persianDay = toPersianNumbers(day.toString());
    
    return `${persianYear}/${persianMonth}/${persianDay} (${monthName})`;
  } catch (error) {
    console.error('Error formatting full date:', error);
    return jalaliDate;
  }
}
