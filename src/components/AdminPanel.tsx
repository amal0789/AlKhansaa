import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { getStorageData } from '@/utils/storage';
import RulesTab from './admin/RulesTab';
import StudentsTab from './admin/StudentsTab';
import ArchiveTab from './admin/ArchiveTab';
import SettingsTab from './admin/SettingsTab';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const AdminPanel = ({ isOpen, onClose }: AdminPanelProps) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    const data = getStorageData();
    if (password === data.settings.adminPass) {
      setIsAuthenticated(true);
      setError('');
      sessionStorage.setItem('isAdmin', 'true');
    } else {
      setError('كلمة المرور غير صحيحة');
    }
  };

  const handleClose = () => {
    setIsAuthenticated(false);
    setPassword('');
    setError('');
    sessionStorage.removeItem('isAdmin');
    onClose();
  };

  if (!isAuthenticated) {
    return (
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl">
              <i className="fas fa-lock ml-2"></i>
              تسجيل دخول الموجهة
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">كلمة المرور</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                placeholder="أدخل كلمة المرور"
                className="text-right"
              />
              {error && <p className="text-sm text-destructive">{error}</p>}
            </div>
            <Button onClick={handleLogin} className="w-full">
              <i className="fas fa-sign-in-alt ml-2"></i>
              دخول
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              كلمة المرور الافتراضية: admin123
            </p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            <i className="fas fa-cog ml-2"></i>
            لوحة الموجهة
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="rules" className="w-full" dir="rtl">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="rules">
              <i className="fas fa-book ml-2"></i>
              القواعد
            </TabsTrigger>
            <TabsTrigger value="students">
              <i className="fas fa-star ml-2"></i>
              المتميزات
            </TabsTrigger>
            <TabsTrigger value="archive">
              <i className="fas fa-archive ml-2"></i>
              الأرشيف
            </TabsTrigger>
            <TabsTrigger value="settings">
              <i className="fas fa-cog ml-2"></i>
              الإعدادات
            </TabsTrigger>
          </TabsList>

          <TabsContent value="rules">
            <RulesTab />
          </TabsContent>

          <TabsContent value="students">
            <StudentsTab />
          </TabsContent>

          <TabsContent value="archive">
            <ArchiveTab />
          </TabsContent>

          <TabsContent value="settings">
            <SettingsTab />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default AdminPanel;
