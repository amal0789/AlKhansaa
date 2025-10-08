import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { exportData } from '@/utils/storage';
import { toast } from 'sonner';

const About = () => {
  const handleExport = () => {
    const jsonData = exportData();
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('تم تصدير النسخة الاحتياطية بنجاح');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <Navbar />
      
      {/* Spacer for fixed header */}
      <div className="h-[180px] md:h-[160px]"></div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center animate-fade-in">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent mb-6 shadow-glow">
              <i className="fas fa-graduation-cap text-5xl text-white"></i>
            </div>
            <h1 className="text-5xl font-bold gradient-text mb-4">
              مدرسة النجاح
            </h1>
            <p className="text-xl text-muted-foreground">
              نحو جيل متميز بالعلم والأخلاق
            </p>
          </div>

          {/* Vision & Mission */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="card-hover animate-slide-up">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center mb-3">
                  <i className="fas fa-eye text-2xl text-white"></i>
                </div>
                <CardTitle className="text-2xl">رؤيتنا</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  أن نكون مدرسة رائدة في تقديم تعليم متميز يسهم في بناء جيل واعٍ ومبدع،
                  قادر على مواجهة تحديات المستقبل بثقة وكفاءة.
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-secondary-glow flex items-center justify-center mb-3">
                  <i className="fas fa-bullseye text-2xl text-white"></i>
                </div>
                <CardTitle className="text-2xl">رسالتنا</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  تقديم بيئة تعليمية محفزة وآمنة، تعزز القيم الأخلاقية والسلوك الإيجابي،
                  وتشجع على الإبداع والابتكار والتفوق الأكاديمي.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Values */}
          <Card className="animate-fade-in">
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-accent-glow flex items-center justify-center mb-3">
                <i className="fas fa-heart text-2xl text-white"></i>
              </div>
              <CardTitle className="text-2xl">قيمنا</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { icon: 'fa-book-open', title: 'التميز الأكاديمي', desc: 'نسعى للتفوق في جميع المجالات' },
                  { icon: 'fa-hands-helping', title: 'الأخلاق الحميدة', desc: 'نبني شخصيات متوازنة وأخلاقية' },
                  { icon: 'fa-lightbulb', title: 'الإبداع والابتكار', desc: 'نشجع التفكير الإبداعي' },
                  { icon: 'fa-users', title: 'العمل الجماعي', desc: 'نعزز روح التعاون والمشاركة' },
                  { icon: 'fa-shield-alt', title: 'الانضباط', desc: 'نحترم القواعد والنظام' },
                  { icon: 'fa-star', title: 'التميز', desc: 'نكافئ الإنجاز والجهد' },
                ].map((value, index) => (
                  <div key={index} className="text-center p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                    <i className={`fas ${value.icon} text-3xl text-primary mb-2`}></i>
                    <h4 className="font-semibold mb-1">{value.title}</h4>
                    <p className="text-sm text-muted-foreground">{value.desc}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Contact & Actions */}
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle className="text-2xl">
                <i className="fas fa-phone ml-2"></i>
                التواصل معنا
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <i className="fas fa-envelope text-primary"></i>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">البريد الإلكتروني</p>
                    <p className="font-medium">info@school.edu.sa</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <i className="fas fa-phone text-primary"></i>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">الهاتف</p>
                    <p className="font-medium" dir="ltr">+966 11 234 5678</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <Button onClick={handleExport} variant="outline" className="w-full">
                  <i className="fas fa-download ml-2"></i>
                  تصدير نسخة احتياطية من البيانات
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;
