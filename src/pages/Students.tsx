import Navbar from '@/components/Navbar';
import StudentCard from '@/components/StudentCard';
import { getStorageData } from '@/utils/storage';
import { getHijriMonthName } from '@/utils/hijri';

const Students = () => {
  const data = getStorageData();
  const behaviorStudents = data.students.filter((s) => s.category === 'behavior' && s.status === 'published');
  const attendanceStudents = data.students.filter((s) => s.category === 'attendance' && s.status === 'published');

  // Group students by Hijri month
  const groupByMonth = (students: typeof behaviorStudents) => {
    const grouped: { [key: string]: typeof students } = {};
    
    students.forEach((student) => {
      const key = `${student.yearHijri}-${student.monthHijri}`;
      if (!grouped[key]) {
        grouped[key] = [];
      }
      grouped[key].push(student);
    });

    return Object.entries(grouped).sort((a, b) => b[0].localeCompare(a[0]));
  };

  const behaviorByMonth = groupByMonth(behaviorStudents);
  const attendanceByMonth = groupByMonth(attendanceStudents);

  const renderSection = (
    title: string,
    icon: string,
    color: string,
    groupedStudents: [string, typeof behaviorStudents][]
  ) => (
    <section className="mb-16">
      <div className="text-center mb-12 animate-fade-in">
        <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br ${color} mb-4 shadow-glow`}>
          <i className={`fas ${icon} text-4xl text-white`}></i>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-2">
          {title}
        </h1>
      </div>

      {groupedStudents.length === 0 ? (
        <div className="text-center py-12">
          <i className="fas fa-inbox text-6xl text-muted-foreground mb-4"></i>
          <p className="text-xl text-muted-foreground">
            لا توجد طالبات منشورة حالياً
          </p>
        </div>
      ) : (
        groupedStudents.map(([key, students]) => {
          const [year, month] = key.split('-').map(Number);
          const monthName = getHijriMonthName(month);

          return (
            <div key={key} className="mb-12">
              <h2 className="text-3xl font-bold text-center mb-8">
                {monthName} {year} هـ
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {students.map((student) => (
                  <StudentCard key={student.id} student={student} />
                ))}
              </div>
            </div>
          );
        })
      )}
    </section>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <Navbar />
      
      {/* Spacer for fixed header */}
      <div className="h-[180px] md:h-[160px]"></div>

      <div className="container mx-auto px-4 py-12">
        {renderSection(
          'المتميزات سلوكياً',
          'fa-star',
          'from-accent to-accent-glow',
          behaviorByMonth
        )}
        
        {renderSection(
          'المتميزات حضورياً',
          'fa-trophy',
          'from-secondary to-secondary-glow',
          attendanceByMonth
        )}
      </div>
    </div>
  );
};

export default Students;
