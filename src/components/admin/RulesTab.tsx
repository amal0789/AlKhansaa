import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { getStorageData, saveStorageData } from '@/utils/storage';
import { createAttachment, validateFile } from '@/utils/fileHelpers';
import { Rule, Attachment } from '@/types';
import { toast } from 'sonner';

const RulesTab = () => {
  const [formData, setFormData] = useState<Partial<Rule>>({
    type: 'behavior',
    title: '',
    body: '',
    status: 'draft',
    attachments: [],
  });
  
  const [editingRule, setEditingRule] = useState<Rule | null>(null);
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
    if (!formData.title || !formData.body) {
      toast.error('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    const data = getStorageData();
    
    if (editingRule) {
      // تحديث قاعدة موجودة
      const index = data.rules.findIndex(r => r.id === editingRule.id);
      if (index !== -1) {
        data.rules[index] = {
          ...editingRule,
          type: formData.type as 'behavior' | 'attendance',
          title: formData.title,
          body: formData.body,
          status: formData.status as 'published' | 'draft',
          attachments: formData.attachments || [],
          updatedAt: new Date().toISOString(),
        };
      }
      
      if (saveStorageData(data)) {
        toast.success('تم تحديث القاعدة بنجاح');
        setEditingRule(null);
        setFormData({
          type: 'behavior',
          title: '',
          body: '',
          status: 'draft',
          attachments: [],
        });
      }
    } else {
      // إضافة قاعدة جديدة
      const newRule: Rule = {
        id: `rule_${Date.now()}`,
        type: formData.type as 'behavior' | 'attendance',
        title: formData.title,
        body: formData.body,
        order: data.rules.length,
        status: formData.status as 'published' | 'draft',
        attachments: formData.attachments || [],
        updatedAt: new Date().toISOString(),
      };

      data.rules.push(newRule);
      
      if (saveStorageData(data)) {
        toast.success('تم إضافة القاعدة بنجاح');
        setFormData({
          type: 'behavior',
          title: '',
          body: '',
          status: 'draft',
          attachments: [],
        });
      }
    }
  };
  
  const handleEdit = (rule: Rule) => {
    setEditingRule(rule);
    setFormData({
      type: rule.type,
      title: rule.title,
      body: rule.body,
      status: rule.status,
      attachments: rule.attachments,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const handleDelete = (ruleId: string) => {
    if (!confirm('هل أنت متأكد من حذف هذه القاعدة؟')) return;
    
    const data = getStorageData();
    data.rules = data.rules.filter(r => r.id !== ruleId);
    
    if (saveStorageData(data)) {
      toast.success('تم حذف القاعدة بنجاح');
    }
  };
  
  const handleCancelEdit = () => {
    setEditingRule(null);
    setFormData({
      type: 'behavior',
      title: '',
      body: '',
      status: 'draft',
      attachments: [],
    });
  };

  return (
    <div className="space-y-6 py-4">
      <Card>
        <CardHeader>
          <CardTitle>
            {editingRule ? 'تعديل القاعدة' : 'إضافة قاعدة جديدة'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">نوع القاعدة</label>
              <Select
                value={formData.type}
                onValueChange={(value) => setFormData({ ...formData, type: value as 'behavior' | 'attendance' })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="behavior">قواعد السلوك</SelectItem>
                  <SelectItem value="attendance">قواعد المواظبة</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">الحالة</label>
              <Select
                value={formData.status}
                onValueChange={(value) => setFormData({ ...formData, status: value as 'published' | 'draft' })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">مسودة</SelectItem>
                  <SelectItem value="published">منشور</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">عنوان القاعدة</label>
            <Input
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="مثال: الالتزام بالزي المدرسي"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">وصف القاعدة</label>
            <Textarea
              value={formData.body}
              onChange={(e) => setFormData({ ...formData, body: e.target.value })}
              placeholder="اكتب تفاصيل القاعدة هنا..."
              rows={4}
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
            <p className="text-xs text-muted-foreground">
              ⚠️ تحذير: ملفات PDF الكبيرة قد تفشل في التخزين. الحد الأقصى 20MB لكل ملف.
            </p>
          </div>

          {formData.attachments && formData.attachments.length > 0 && (
            <div className="space-y-2">
              <label className="text-sm font-medium">المرفقات المضافة ({formData.attachments.length})</label>
              <div className="grid grid-cols-3 gap-2">
                {formData.attachments.map((att) => (
                  <div key={att.id} className="relative border rounded p-2">
                    {att.type === 'image' ? (
                      <img src={att.url} alt={att.name} className="w-full h-20 object-cover rounded" />
                    ) : (
                      <div className="flex flex-col items-center justify-center h-20">
                        <i className="fas fa-file-pdf text-destructive text-2xl"></i>
                        <span className="text-xs truncate w-full text-center">{att.name}</span>
                      </div>
                    )}
                    <Button
                      size="sm"
                      variant="destructive"
                      className="absolute -top-2 -left-2 h-6 w-6 p-0 rounded-full"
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
              <i className={`fas ${editingRule ? 'fa-save' : 'fa-plus'} ml-2`}></i>
              {editingRule ? 'حفظ التعديلات' : 'إضافة القاعدة'}
            </Button>
            {editingRule && (
              <Button onClick={handleCancelEdit} variant="outline">
                <i className="fas fa-times ml-2"></i>
                إلغاء
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
      
      {/* قائمة القواعد المنشورة */}
      <Card>
        <CardHeader>
          <CardTitle>القواعد المنشورة</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.rules.filter(r => r.status === 'published').length === 0 ? (
              <p className="text-center text-muted-foreground py-8">لا توجد قواعد منشورة</p>
            ) : (
              data.rules
                .filter(r => r.status === 'published')
                .map(rule => (
                  <div key={rule.id} className="border rounded-lg p-4 space-y-2">
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`px-2 py-1 rounded text-xs ${
                            rule.type === 'behavior' 
                              ? 'bg-primary/10 text-primary' 
                              : 'bg-secondary/10 text-secondary'
                          }`}>
                            {rule.type === 'behavior' ? 'سلوك' : 'مواظبة'}
                          </span>
                        </div>
                        <h3 className="font-bold text-lg mb-1">{rule.title}</h3>
                        <p className="text-sm text-muted-foreground">{rule.body}</p>
                        {rule.attachments.length > 0 && (
                          <p className="text-xs text-muted-foreground mt-2">
                            <i className="fas fa-paperclip ml-1"></i>
                            {rule.attachments.length} مرفق
                          </p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(rule)}
                        >
                          <i className="fas fa-edit"></i>
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(rule.id)}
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

export default RulesTab;
