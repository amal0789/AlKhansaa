import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { getStorageData, saveStorageData } from '@/utils/storage';
import { createAttachment, validateFile } from '@/utils/fileHelpers';
import { Student, Attachment, HIJRI_MONTHS } from '@/types';
import { getCurrentHijriDate } from '@/utils/hijri';
import { toast } from 'sonner';

const StudentsTab = () => {
  const currentHijri = getCurrentHijriDate();
  
  const [formData, setFormData] = useState<Partial<Student>>({
    name: '',
    grade: '',
    section: '',
    category: 'behavior',
    monthHijri: currentHijri.month,
    yearHijri: currentHijri.year,
    reason: '',
    status: 'hidden',
    attachments: [],
  });

  const [bulkNames, setBulkNames] = useState('');
  const [bulkPdfAttachment, setBulkPdfAttachment] = useState<Attachment | null>(null);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const data = getStorageData();

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const newAttachments: Attachment[] = [];

    for (const file of files) {
      const validation = validateFile(file);
      if (!validation.valid) {
        toast.error(validation.error);
        continue;
      }

      try {
        const attachment = await createAttachment(file);
        newAttachments.push(attachment);
      } catch (error) {
        toast.error(`فشل رفع الملف: ${file.name}`);
      }
    }

    setFormData((prev) => ({
      ...prev,
      attachments: [...(prev.attachments || []), ...newAttachments],
    }));

    toast.success(`تم رفع ${newAttachments.length} ملف بنجاح`);
  };

  const handleRemoveAttachment = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      attachments: prev.attachments?.filter((att) => att.id !== id) || [],
    }));
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.grade || !formData.section || !formData.reason) {
      toast.error('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    const data = getStorageData();
    
    if (editingStudent) {
      // تحديث طالبة موجودة
      const index = data.students.findIndex(s => s.id === editingStudent.id);
      if (index !== -1) {
        data.students[index] = {
          ...editingStudent,
          name: formData.name,
          grade: formData.grade,
          section: formData.section,
          category: formData.category as 'behavior' | 'attendance',
          monthHijri: formData.monthHijri || currentHijri.month,
          yearHijri: formData.yearHijri || currentHijri.year,
          reason: formData.reason,
          status: formData.status as 'hidden' | 'published',
          attachments: formData.attachments || [],
        };
      }
      
      if (saveStorageData(data)) {
        toast.success('تم تحديث بيانات الطالبة بنجاح');
        setEditingStudent(null);
        setFormData({
          name: '',
          grade: '',
          section: '',
          category: 'behavior',
          monthHijri: currentHijri.month,
          yearHijri: currentHijri.year,
          reason: '',
          status: 'hidden',
          attachments: [],
        });
      }
    } else {
      // إضافة طالبة جديدة
      const newStudent: Student = {
        id: `student_${Date.now()}`,
        name: formData.name,
        grade: formData.grade,
        section: formData.section,
        category: formData.category as 'behavior' | 'attendance',
        monthHijri: formData.monthHijri || currentHijri.month,
        yearHijri: formData.yearHijri || currentHijri.year,
        reason: formData.reason,
        status: formData.status as 'hidden' | 'published',
        attachments: formData.attachments || [],
        createdAt: new Date().toISOString(),
      };

      data.students.push(newStudent);
      
      if (saveStorageData(data)) {
        toast.success('تم إضافة الطالبة بنجاح');
        setFormData({
          name: '',
          grade: '',
          section: '',
          category: 'behavior',
          monthHijri: currentHijri.month,
          yearHijri: currentHijri.year,
          reason: '',
          status: 'hidden',
          attachments: [],
        });
      }
    }
  };
  
  const handleEdit = (student: Student) => {
    setEditingStudent(student);
    setFormData({
      name: student.name,
      grade: student.grade,
      section: student.section,
      category: student.category,
      monthHijri: student.monthHijri,
      yearHijri: student.yearHijri,
      reason: student.reason,
      status: student.status,
      attachments: student.attachments,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const handleDelete = (studentId: string) => {
    if (!confirm('هل أنت متأكد من حذف هذه الطالبة؟')) return;
    
    const data = getStorageData();
    data.students = data.students.filter(s => s.id !== studentId);
    
    if (saveStorageData(data)) {
      toast.success('تم حذف الطالبة بنجاح');
    }
  };
  
  const handleCancelEdit = () => {
    setEditingStudent(null);
    setFormData({
      name: '',
      grade: '',
      section: '',
      category: 'behavior',
      monthHijri: currentHijri.month,
      yearHijri: currentHijri.year,
      reason: '',
      status: 'hidden',
      attachments: [],
    });
  };

  const handleBulkSubmit = () => {
    const names = bulkNames.trim().split('\n').filter(name => name.trim());
    
    if (names.length === 0) {
      toast.error('يرجى إدخال أسماء الطالبات');
      return;
    }

    if (!formData.grade || !formData.section || !formData.reason) {
      toast.error('يرجى ملء الصف والشعبة وسبب التميز');
      return;
    }

    const data = getStorageData();
    let addedCount = 0;

    names.forEach(name => {
      const newStudent: Student = {
        id: `student_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        name: name.trim(),
        grade: formData.grade!,
        section: formData.section!,
        category: formData.category as 'behavior' | 'attendance',
        monthHijri: formData.monthHijri || currentHijri.month,
        yearHijri: formData.yearHijri || currentHijri.year,
        reason: formData.reason!,
        attachments: bulkPdfAttachment ? [bulkPdfAttachment] : [],
        status: formData.status as 'hidden' | 'published',
        createdAt: new Date().toISOString(),
      };
      data.students.push(newStudent);
      addedCount++;
    });

    if (saveStorageData(data)) {
      toast.success(`تمت إضافة ${addedCount} طالبة بنجاح`);
      setBulkNames('');
      setBulkPdfAttachment(null);
      setFormData({
        name: '',
        grade: '',
        section: '',
        category: 'behavior',
        monthHijri: currentHijri.month,
        yearHijri: currentHijri.year,
        reason: '',
        status: 'hidden',
        attachments: [],
      });
    }
  };

  const handleBulkPdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateFile(file);
    if (!validation.valid) {
      toast.error(validation.error);
      return;
    }

    if (file.type !== 'application/pdf') {
      toast.error('يرجى رفع ملف PDF فقط');
      return;
    }

    try {
      const attachment = await createAttachment(file);
      setBulkPdfAttachment(attachment);
      toast.success('تم رفع ملف PDF بنجاح');
    } catch (error) {
      toast.error('فشل رفع الملف');
    }
  };

  return (
    <div className="space-y-6 py-4">
      <Tabs defaultValue="single" dir="rtl">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="single">إضافة فردية</TabsTrigger>
          <TabsTrigger value="bulk">إضافة جماعية</TabsTrigger>
        </TabsList>

        <TabsContent value="single">
          <Card>
            <CardHeader>
              <CardTitle>
                {editingStudent ? 'تعديل بيانات الطالبة' : 'إضافة طالبة متميزة'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">اسم الطالبة</label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="مثال: نورة أحمد"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">الصف</label>
              <Input
                value={formData.grade}
                onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                placeholder="مثال: الأول الثانوي"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">الشعبة</label>
              <Input
                value={formData.section}
                onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                placeholder="مثال: أ"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">نوع التميز</label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value as 'behavior' | 'attendance' })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="behavior">سلوكياً</SelectItem>
                  <SelectItem value="attendance">حضورياً</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">الحالة</label>
              <Select
                value={formData.status}
                onValueChange={(value) => setFormData({ ...formData, status: value as 'hidden' | 'published' })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hidden">مخفي</SelectItem>
                  <SelectItem value="published">منشور</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">الشهر الهجري</label>
              <Select
                value={formData.monthHijri?.toString()}
                onValueChange={(value) => setFormData({ ...formData, monthHijri: parseInt(value) })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {HIJRI_MONTHS.map((month, index) => (
                    <SelectItem key={index + 1} value={(index + 1).toString()}>
                      {month}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">السنة الهجرية</label>
              <Input
                type="number"
                value={formData.yearHijri}
                onChange={(e) => setFormData({ ...formData, yearHijri: parseInt(e.target.value) })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">سبب التميز</label>
            <Textarea
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              placeholder="اكتب سبب تميز الطالبة..."
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">المرفقات (صور / PDF)</label>
            <Input
              type="file"
              multiple
              accept="image/*,application/pdf"
              onChange={handleFileUpload}
              className="cursor-pointer"
            />
          </div>

          {formData.attachments && formData.attachments.length > 0 && (
            <div className="space-y-2">
              <label className="text-sm font-medium">المرفقات المضافة ({formData.attachments.length})</label>
              <div className="grid grid-cols-4 gap-2">
                {formData.attachments.map((att) => (
                  <div key={att.id} className="relative border rounded p-2">
                    {att.type === 'image' ? (
                      <img src={att.url} alt={att.name} className="w-full h-16 object-cover rounded" />
                    ) : (
                      <div className="flex flex-col items-center justify-center h-16">
                        <i className="fas fa-file-pdf text-destructive text-xl"></i>
                      </div>
                    )}
                    <Button
                      size="sm"
                      variant="destructive"
                      className="absolute -top-2 -left-2 h-5 w-5 p-0 rounded-full"
                      onClick={() => handleRemoveAttachment(att.id)}
                    >
                      <i className="fas fa-times text-xs"></i>
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-2">
            <Button onClick={handleSubmit} className="flex-1">
              <i className={`fas ${editingStudent ? 'fa-save' : 'fa-plus'} ml-2`}></i>
              {editingStudent ? 'حفظ التعديلات' : 'إضافة الطالبة'}
            </Button>
            {editingStudent && (
              <Button onClick={handleCancelEdit} variant="outline">
                <i className="fas fa-times ml-2"></i>
                إلغاء
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
        </TabsContent>

        <TabsContent value="bulk">
          <Card>
            <CardHeader>
              <CardTitle>إضافة مجموعة طالبات</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">الصف</label>
                  <Input
                    value={formData.grade}
                    onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                    placeholder="مثال: الأول"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">الشعبة</label>
                  <Input
                    value={formData.section}
                    onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                    placeholder="مثال: أ"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">التصنيف</label>
                <Select
                  value={formData.category}
                  onValueChange={(value: 'behavior' | 'attendance') =>
                    setFormData({ ...formData, category: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="behavior">متميزة سلوكياً</SelectItem>
                    <SelectItem value="attendance">متميزة حضورياً</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">الشهر الهجري</label>
                  <Select
                    value={formData.monthHijri?.toString()}
                    onValueChange={(value) =>
                      setFormData({ ...formData, monthHijri: parseInt(value) })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {HIJRI_MONTHS.map((month, index) => (
                        <SelectItem key={index + 1} value={(index + 1).toString()}>
                          {month}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">السنة الهجرية</label>
                  <Input
                    type="number"
                    value={formData.yearHijri}
                    onChange={(e) =>
                      setFormData({ ...formData, yearHijri: parseInt(e.target.value) })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">سبب التميز</label>
                <Textarea
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  placeholder="اذكر سبب التميز"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">أسماء الطالبات (كل اسم في سطر)</label>
                <Textarea
                  value={bulkNames}
                  onChange={(e) => setBulkNames(e.target.value)}
                  placeholder="أدخل اسم كل طالبة في سطر منفصل&#10;مثال:&#10;فاطمة أحمد&#10;مريم محمد&#10;عائشة علي"
                  rows={8}
                  className="font-mono"
                />
                <p className="text-xs text-muted-foreground">
                  💡 أدخل اسم كل طالبة في سطر جديد
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">أو: رفع ملف PDF بأسماء الطالبات</label>
                <Input
                  type="file"
                  accept="application/pdf"
                  onChange={handleBulkPdfUpload}
                  className="cursor-pointer"
                />
                {bulkPdfAttachment && (
                  <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                    <i className="fas fa-file-pdf text-red-500 text-2xl"></i>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{bulkPdfAttachment.name}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setBulkPdfAttachment(null)}
                    >
                      <i className="fas fa-times"></i>
                    </Button>
                  </div>
                )}
                <p className="text-xs text-muted-foreground">
                  📄 سيتم إرفاق ملف PDF لجميع الطالبات المضافة
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">حالة النشر</label>
                <Select
                  value={formData.status}
                  onValueChange={(value: 'published' | 'hidden') =>
                    setFormData({ ...formData, status: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="published">منشور</SelectItem>
                    <SelectItem value="hidden">مخفي</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button onClick={handleBulkSubmit} className="w-full" size="lg">
                <i className="fas fa-users ml-2"></i>
                إضافة جميع الطالبات
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      {/* قائمة الطالبات المنشورة */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>الطالبات المنشورة</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.students.filter(s => s.status === 'published').length === 0 ? (
              <p className="text-center text-muted-foreground py-8">لا توجد طالبات منشورة</p>
            ) : (
              data.students
                .filter(s => s.status === 'published')
                .map(student => (
                  <div key={student.id} className="border rounded-lg p-4 space-y-2">
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`px-2 py-1 rounded text-xs ${
                            student.category === 'behavior' 
                              ? 'bg-accent/10 text-accent' 
                              : 'bg-secondary/10 text-secondary'
                          }`}>
                            {student.category === 'behavior' ? 'سلوكي' : 'حضوري'}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {HIJRI_MONTHS[student.monthHijri - 1]} {student.yearHijri} هـ
                          </span>
                        </div>
                        <h3 className="font-bold text-lg mb-1">{student.name}</h3>
                        <p className="text-sm text-muted-foreground mb-1">
                          {student.grade} - {student.section}
                        </p>
                        <p className="text-sm">{student.reason}</p>
                        {student.attachments.length > 0 && (
                          <p className="text-xs text-muted-foreground mt-2">
                            <i className="fas fa-paperclip ml-1"></i>
                            {student.attachments.length} مرفق
                          </p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(student)}
                        >
                          <i className="fas fa-edit"></i>
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(student.id)}
                        >
                          <i className="fas fa-trash"></i>
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StudentsTab;
