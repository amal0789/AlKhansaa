import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import AdminPanel from '@/components/AdminPanel';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { HIJRI_MONTHS } from '@/types';

const Index = () => {
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [selectedYear, setSelectedYear] = useState('1447');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('all');

  return (
    <div className="min-h-screen flex flex-col bg-muted">
      <Navbar />
      
      {/* Spacer for fixed header */}
      <div className="h-[180px] md:h-[160px]"></div>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Rules Button */}
        <div className="max-w-3xl mx-auto mb-12">
          <Button
            size="lg"
            asChild
            className="w-full bg-gradient-to-r from-primary to-primary-glow hover:opacity-90 text-white text-xl py-8 rounded-lg shadow-primary"
          >
            <Link to="/rules">
              <i className="fas fa-book ml-3"></i>
              قواعد السلوك والمواظبة
            </Link>
          </Button>
        </div>

        {/* Honor Boards Section */}
        <section className="max-w-5xl mx-auto mb-12">
          <div className="flex items-center justify-end gap-3 mb-6">
            <h2 className="text-3xl font-bold text-foreground">لوحات الشرف الشهرية</h2>
            <i className="fas fa-star text-accent text-3xl"></i>
          </div>

          {/* Filters */}
          <div className="flex gap-4 justify-end mb-8 flex-wrap">
            <Select value={selectedGrade} onValueChange={setSelectedGrade}>
              <SelectTrigger className="w-48 bg-white">
                <SelectValue placeholder="اختر الصف" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">كل الصفوف</SelectItem>
                <SelectItem value="1">الأول</SelectItem>
                <SelectItem value="2">الثاني</SelectItem>
                <SelectItem value="3">الثالث</SelectItem>
                <SelectItem value="4">الرابع</SelectItem>
                <SelectItem value="5">الخامس</SelectItem>
                <SelectItem value="6">السادس</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-48 bg-white">
                <SelectValue placeholder="اختر الشهر" />
              </SelectTrigger>
              <SelectContent>
                {HIJRI_MONTHS.map((month, index) => (
                  <SelectItem key={index + 1} value={String(index + 1)}>
                    {month}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-32 bg-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1446">1446</SelectItem>
                <SelectItem value="1447">1447</SelectItem>
                <SelectItem value="1448">1448</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Honor Sections */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="bg-white shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <i className="fas fa-user text-accent text-2xl"></i>
                  <h3 className="text-2xl font-bold text-accent">المتميزات سلوكيا</h3>
                </div>
                <p className="text-muted-foreground text-center py-8">
                  لا توجد بيانات لعرضها
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <i className="fas fa-user text-secondary text-2xl"></i>
                  <h3 className="text-2xl font-bold text-secondary">المتميزات حضوريا</h3>
                </div>
                <p className="text-muted-foreground text-center py-8">
                  لا توجد بيانات لعرضها
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Info Section */}
          <Card className="bg-white shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <i className="fas fa-info-circle text-accent text-2xl"></i>
                <h3 className="text-2xl font-bold text-accent">نبذة تعريفية</h3>
              </div>
              <p className="text-foreground leading-relaxed">
                يتم اختيار الطالبات المتميزات بناءً على معايير واضحة ومنصفة تهدف إلى تشجيع السلوك الإيجابي والمواظبة على الحضور. يتم التقييم شهريًا من قبل إدارة المدرسة والهيئة التعليمية لضمان العدالة وتكريم المستحقات.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Admin Button (hidden) */}
        <div className="text-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAdminPanel(true)}
            className="opacity-20 hover:opacity-100 transition-opacity"
          >
            <i className="fas fa-cog ml-2"></i>
            لوحة الموجهة
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">
            للتواصل: 2024 © | example@school.edu | ابتدائية الخنساء برغدان. جميع الحقوق محفوظة.
          </p>
        </div>
      </footer>

      {/* Admin Panel Modal */}
      <AdminPanel isOpen={showAdminPanel} onClose={() => setShowAdminPanel(false)} />
    </div>
  );
};

export default Index;
