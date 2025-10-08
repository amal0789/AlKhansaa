import { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { getStorageData, saveStorageData } from '@/utils/storage';
import { HIJRI_MONTHS } from '@/types';
import { getCurrentHijriDate } from '@/utils/hijri';
import { toast } from 'sonner';

const ArchiveTab = () => {
  const currentHijri = getCurrentHijriDate();
  const [selectedMonth, setSelectedMonth] = useState(currentHijri.month);
  const [selectedYear, setSelectedYear] = useState(currentHijri.year);

  const data = getStorageData();
  const filteredStudents = data.students.filter(
    (s) => s.monthHijri === selectedMonth && s.yearHijri === selectedYear
  );

  const handleToggleStatus = (id: string) => {
    const student = data.students.find((s) => s.id === id);
    if (!student) return;

    student.status = student.status === 'published' ? 'hidden' : 'published';
    
    if (saveStorageData(data)) {
      toast.success(`تم ${student.status === 'published' ? 'نشر' : 'إخفاء'} الطالبة`);
      window.location.reload();
    }
  };

  const handleDelete = (id: string) => {
    if (!confirm('هل أنت متأكد من حذف هذا السجل؟')) return;

    data.students = data.students.filter((s) => s.id !== id);
    
    if (saveStorageData(data)) {
      toast.success('تم حذف السجل بنجاح');
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6 py-4">
      <div className="flex gap-4">
        <Select value={selectedMonth.toString()} onValueChange={(v) => setSelectedMonth(parseInt(v))}>
          <SelectTrigger className="w-[200px]">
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

        <Select value={selectedYear.toString()} onValueChange={(v) => setSelectedYear(parseInt(v))}>
          <SelectTrigger className="w-[150px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {[currentHijri.year - 1, currentHijri.year, currentHijri.year + 1].map((year) => (
              <SelectItem key={year} value={year.toString()}>
                {year} هـ
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        {filteredStudents.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            لا توجد سجلات في هذا الشهر
          </p>
        ) : (
          filteredStudents.map((student) => (
            <Card key={student.id}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-semibold">{student.name}</h4>
                      <Badge variant={student.status === 'published' ? 'default' : 'secondary'}>
                        {student.status === 'published' ? 'منشور' : 'مخفي'}
                      </Badge>
                      <Badge variant="outline">
                        {student.category === 'behavior' ? 'سلوكياً' : 'حضورياً'}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {student.grade} - {student.section}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant={student.status === 'published' ? 'outline' : 'default'}
                      onClick={() => handleToggleStatus(student.id)}
                    >
                      <i className={`fas ${student.status === 'published' ? 'fa-eye-slash' : 'fa-eye'} ml-2`}></i>
                      {student.status === 'published' ? 'إخفاء' : 'نشر'}
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(student.id)}>
                      <i className="fas fa-trash ml-2"></i>
                      حذف
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default ArchiveTab;
