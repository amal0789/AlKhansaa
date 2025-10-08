import { SMSData, Settings } from '@/types';

const STORAGE_KEY = 'sms_data_v1';

const defaultSettings: Settings = {
  adminPass: '0789', // كلمة المرور الافتراضية
  siteTitle: 'مدرسة النجاح',
};

export const getStorageData = (): SMSData => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error reading from localStorage:', error);
  }

  return {
    rules: [],
    students: [],
    settings: defaultSettings,
  };
};

export const saveStorageData = (data: SMSData): boolean => {
  try {
    const dataString = JSON.stringify(data);
    const sizeInMB = (new Blob([dataString]).size / (1024 * 1024)).toFixed(2);
    
    console.log('Attempting to save data:', {
      totalSizeMB: sizeInMB,
      rulesCount: data.rules.length,
      studentsCount: data.students.length
    });
    
    localStorage.setItem(STORAGE_KEY, dataString);
    return true;
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    // Check if quota exceeded
    if (error instanceof Error && error.name === 'QuotaExceededError') {
      const currentSize = new Blob([JSON.stringify(data)]).size;
      const sizeMB = (currentSize / (1024 * 1024)).toFixed(2);
      
      alert(`⚠️ فشل الحفظ: localStorage ممتلئ!\n\nالحجم الحالي: ${sizeMB} MB\n\nالحلول:\n1. احذف بعض السجلات القديمة\n2. استخدم ملفات بأحجام أصغر\n3. استخدم خدمة تخزين سحابية`);
      
      // Try to save without the last added item
      return false;
    }
    alert('فشل حفظ البيانات. يرجى المحاولة مرة أخرى.');
    return false;
  }
};

export const exportData = (): string => {
  const data = getStorageData();
  return JSON.stringify(data, null, 2);
};

export const importData = (jsonString: string): boolean => {
  try {
    const data = JSON.parse(jsonString) as SMSData;
    return saveStorageData(data);
  } catch (error) {
    console.error('Error importing data:', error);
    return false;
  }
};
