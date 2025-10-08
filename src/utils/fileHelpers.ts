import { Attachment } from '@/types';

export const readFileAsDataURL = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const createAttachment = async (file: File): Promise<Attachment> => {
  const url = await readFileAsDataURL(file);
  
  return {
    id: `att_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    type: file.type.startsWith('image/') ? 'image' : 'pdf',
    name: file.name,
    mime: file.type,
    url,
    createdAt: new Date().toISOString(),
  };
};

export const validateFile = (file: File): { valid: boolean; error?: string } => {
  const maxSize = 20 * 1024 * 1024; // 20MB
  
  // تحذير: عند تحويل الملف إلى base64، يزداد حجمه بحوالي 33%
  // لذا الحد الفعلي للتخزين هو حوالي 15MB للملف الأصلي
  const recommendedMaxSize = 15 * 1024 * 1024; // 15MB (موصى به)
  
  console.log('File validation:', {
    name: file.name,
    size: file.size,
    sizeInMB: (file.size / (1024 * 1024)).toFixed(2) + 'MB',
    type: file.type
  });
  
  if (file.size > maxSize) {
    return { 
      valid: false, 
      error: `حجم الملف (${(file.size / (1024 * 1024)).toFixed(2)} MB) يتجاوز الحد الأقصى 20 MB` 
    };
  }
  
  if (file.size > recommendedMaxSize) {
    console.warn('ملف كبير: قد يفشل التخزين في localStorage بعد التحويل إلى base64');
  }
  
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'application/pdf'];
  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: 'نوع الملف غير مدعوم. يُسمح فقط بالصور وملفات PDF' };
  }
  
  return { valid: true };
};
