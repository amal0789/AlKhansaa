import { useState } from 'react';
import { Student } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface StudentCardProps {
  student: Student;
}

const StudentCard = ({ student }: StudentCardProps) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedPdf, setSelectedPdf] = useState<string | null>(null);

  const categoryConfig = {
    behavior: {
      icon: 'fa-award',
      emoji: '⭐',
      color: 'from-accent to-accent-glow',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent',
    },
    attendance: {
      icon: 'fa-trophy',
      emoji: '🏆',
      color: 'from-secondary to-secondary-glow',
      bgColor: 'bg-secondary/10',
      borderColor: 'border-secondary',
    },
  };

  const config = categoryConfig[student.category];

  return (
    <>
      <Card className="card-hover animate-fade-in border-border/50 shadow-card overflow-hidden">
        <div className={`h-1.5 bg-gradient-to-r ${config.color}`}></div>
        <CardHeader className="bg-gradient-to-br from-card to-muted/20">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${config.color} flex items-center justify-center shadow-lg animate-bounce-in`}>
                  <span className="text-2xl">{config.emoji}</span>
                </div>
                <CardTitle className="text-xl md:text-2xl">{student.name}</CardTitle>
              </div>
              <div className="flex gap-2 flex-wrap">
                <Badge className={`${config.bgColor} text-foreground border-0`}>
                  <i className="fas fa-graduation-cap ml-1"></i>
                  الصف: {student.grade}
                </Badge>
                <Badge variant="outline" className="border-border">
                  <i className="fas fa-users ml-1"></i>
                  الشعبة: {student.section}
                </Badge>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div className={`bg-gradient-to-br from-muted/30 to-muted/10 rounded-xl p-4 border-r-4 ${config.borderColor}`}>
            <div className="flex items-start gap-2 mb-2">
              <i className={`fas ${config.icon} text-lg mt-1`}></i>
              <p className="text-sm font-semibold">سبب التميز:</p>
            </div>
            <p className="text-foreground leading-relaxed">{student.reason}</p>
          </div>

          {student.attachments.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <i className="fas fa-paperclip text-accent"></i>
                <h4 className="font-semibold text-sm">المرفقات ({student.attachments.length})</h4>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {student.attachments.map((attachment, index) => (
                  <div key={attachment.id} className="animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    {attachment.type === 'image' ? (
                      <div
                        className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer shadow-md border-2 border-border hover:border-primary transition-all duration-300 hover:shadow-primary"
                        onClick={() => setSelectedImage(attachment.url)}
                      >
                        <img
                          src={attachment.url}
                          alt={attachment.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                            <i className="fas fa-search-plus text-white text-xl"></i>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>

              {/* عرض PDFs بشكل كامل مباشرة */}
              {student.attachments
                .filter((att) => att.type === 'pdf')
                .map((att) => (
                  <div key={att.id} className="space-y-3 mt-4">
                    <div className="flex items-center justify-between gap-3 p-3 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20 rounded-lg border border-red-200 dark:border-red-800">
                      <div className="flex items-center gap-2">
                        <i className="fas fa-file-pdf text-red-500 text-2xl"></i>
                        <div>
                          <p className="font-semibold text-sm">{att.name}</p>
                          <p className="text-xs text-muted-foreground">اضغط للتحميل أو استعرض الملف أدناه</p>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          const link = document.createElement('a');
                          link.href = att.url;
                          link.download = att.name;
                          link.click();
                        }}
                        className="hover:scale-105 transition-transform text-xs"
                      >
                        <i className="fas fa-download ml-1"></i>
                        تحميل
                      </Button>
                    </div>
                    
                    {/* عرض PDF بشكل كامل مباشرة */}
                    <div className="w-full border-2 border-red-200 dark:border-red-800 rounded-lg overflow-hidden shadow-lg bg-white dark:bg-gray-900">
                      <iframe
                        src={att.url}
                        className="w-full"
                        style={{ height: '600px', minHeight: '500px' }}
                        title={att.name}
                      />
                    </div>
                  </div>
                ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Image Viewer Modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>عرض الصورة</DialogTitle>
          </DialogHeader>
          {selectedImage && (
            <img src={selectedImage} alt="عرض كامل" className="w-full h-auto rounded-lg" />
          )}
        </DialogContent>
      </Dialog>

      {/* PDF Viewer Modal */}
      <Dialog open={!!selectedPdf} onOpenChange={() => setSelectedPdf(null)}>
        <DialogContent className="max-w-6xl h-[90vh]">
          <DialogHeader>
            <DialogTitle>عرض ملف PDF</DialogTitle>
          </DialogHeader>
          {selectedPdf && (
            <iframe
              src={selectedPdf}
              className="w-full h-full border-0"
              title="PDF Viewer"
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default StudentCard;
