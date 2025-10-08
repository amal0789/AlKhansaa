import Navbar from '@/components/Navbar';
import RuleCard from '@/components/RuleCard';
import { getStorageData } from '@/utils/storage';

const Rules = () => {
  const data = getStorageData();
  const behaviorRules = data.rules.filter((r) => r.type === 'behavior' && r.status === 'published');
  const attendanceRules = data.rules.filter((r) => r.type === 'attendance' && r.status === 'published');

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <Navbar />
      
      {/* Spacer for fixed header */}
      <div className="h-[180px] md:h-[160px]"></div>

      <div className="container mx-auto px-4 py-12">
        {/* Behavior Rules Section */}
        <section className="mb-16">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary-glow mb-4 shadow-glow">
              <i className="fas fa-user-graduate text-4xl text-white"></i>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-2">
              قواعد السلوك
            </h1>
            <p className="text-lg text-muted-foreground">
              القواعد الأساسية للسلوك المثالي في المدرسة
            </p>
          </div>

          {behaviorRules.length === 0 ? (
            <div className="text-center py-12">
              <i className="fas fa-inbox text-6xl text-muted-foreground mb-4"></i>
              <p className="text-xl text-muted-foreground">
                لا توجد قواعد منشورة حالياً
              </p>
            </div>
          ) : (
            <div className="grid gap-6 max-w-4xl mx-auto">
              {behaviorRules.map((rule) => (
                <RuleCard key={rule.id} rule={rule} />
              ))}
            </div>
          )}
        </section>

        {/* Attendance Rules Section */}
        <section>
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-secondary to-secondary-glow mb-4 shadow-glow">
              <i className="fas fa-calendar-check text-4xl text-white"></i>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-2">
              قواعد المواظبة
            </h1>
            <p className="text-lg text-muted-foreground">
              الالتزام بالحضور والمواعيد المدرسية
            </p>
          </div>

          {attendanceRules.length === 0 ? (
            <div className="text-center py-12">
              <i className="fas fa-inbox text-6xl text-muted-foreground mb-4"></i>
              <p className="text-xl text-muted-foreground">
                لا توجد قواعد منشورة حالياً
              </p>
            </div>
          ) : (
            <div className="grid gap-6 max-w-4xl mx-auto">
              {attendanceRules.map((rule) => (
                <RuleCard key={rule.id} rule={rule} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Rules;
