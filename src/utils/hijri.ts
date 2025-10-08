/**
 * تحويل تقريبي من التاريخ الميلادي إلى الهجري
 * ملاحظة: هذا التحويل تقريبي ولا يعتمد عليه لدقة عالية
 * للدقة الكاملة، يُنصح باستخدام مكتبة moment-hijri أو luxon
 */

export interface HijriDate {
  year: number;
  month: number; // 1-12
  day: number;
}

export const gregorianToHijri = (date: Date): HijriDate => {
  // خوارزمية تقريبية بسيطة
  // السنة الهجرية تبدأ من 622م
  const gregorianYear = date.getFullYear();
  const gregorianMonth = date.getMonth() + 1;
  const gregorianDay = date.getDate();

  // حساب تقريبي للسنة الهجرية
  const hijriYear = Math.floor((gregorianYear - 622) * 1.030684) + 1;

  // حساب تقريبي للشهر (نستخدم الفرق في عدد الأيام)
  const dayOfYear = Math.floor((Date.UTC(gregorianYear, gregorianMonth - 1, gregorianDay) - Date.UTC(gregorianYear, 0, 0)) / 86400000);
  const approximateHijriMonth = Math.floor((dayOfYear / 354) * 12) + 1;
  const hijriMonth = Math.min(12, Math.max(1, approximateHijriMonth));

  return {
    year: hijriYear,
    month: hijriMonth,
    day: gregorianDay, // استخدام نفس اليوم تقريبًا
  };
};

export const getCurrentHijriDate = (): HijriDate => {
  return gregorianToHijri(new Date());
};

export const getHijriMonthName = (month: number): string => {
  const months = [
    'محرم',
    'صفر',
    'ربيع الأول',
    'ربيع الثاني',
    'جمادى الأولى',
    'جمادى الآخرة',
    'رجب',
    'شعبان',
    'رمضان',
    'شوال',
    'ذو القعدة',
    'ذو الحجة'
  ];
  
  return months[month - 1] || '';
};
