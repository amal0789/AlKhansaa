import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { getStorageData, saveStorageData, exportData, importData } from '@/utils/storage';
import { toast } from 'sonner';

const SettingsTab = () => {
  const data = getStorageData();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleChangePassword = () => {
    if (!newPassword || newPassword.length < 6) {
      toast.error('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('كلمات المرور غير متطابقة');
      return;
    }

    data.settings.adminPass = newPassword;
    
    if (saveStorageData(data)) {
      toast.success('تم تغيير كلمة المرور بنجاح');
      setNewPassword('');
      setConfirmPassword('');
    }
  };

  const handleExport = () => {
    const jsonData = exportData();
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('تم تصدير النسخة الاحتياطية');
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (importData(content)) {
        toast.success('تم استيراد البيانات بنجاح');
        setTimeout(() => window.location.reload(), 1000);
      } else {
        toast.error('فشل استيراد البيانات. تأكد من صحة الملف.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 py-4">
      <Card>
        <CardHeader>
          <CardTitle>تغيير كلمة المرور</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">كلمة المرور الجديدة</label>
            <Input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="أدخل كلمة المرور الجديدة"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">تأكيد كلمة المرور</label>
            <Input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="أعد إدخال كلمة المرور"
            />
          </div>

          <Button onClick={handleChangePassword} className="w-full">
            <i className="fas fa-key ml-2"></i>
            تغيير كلمة المرور
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>النسخ الاحتياطي</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button onClick={handleExport} variant="outline" className="w-full">
            <i className="fas fa-download ml-2"></i>
            تصدير نسخة احتياطية (JSON)
          </Button>

          <div className="space-y-2">
            <label className="text-sm font-medium">استيراد نسخة احتياطية</label>
            <Input
              type="file"
              accept=".json"
              onChange={handleImport}
              className="cursor-pointer"
            />
          </div>

          <p className="text-xs text-muted-foreground">
            💡 نصيحة: قم بعمل نسخة احتياطية بشكل دوري لحماية بياناتك
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsTab;
