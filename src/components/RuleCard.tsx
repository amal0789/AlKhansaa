import { useState } from 'react';
import { Rule } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';

interface RuleCardProps {
  rule: Rule;
}

const RuleCard = ({ rule }: RuleCardProps) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedPdf, setSelectedPdf] = useState<string | null>(null);

  const typeConfig = {
    behavior: {
      icon: 'fa-user-check',
      color: 'from-primary to-primary-glow',
      bgColor: 'bg-primary/10',
    },
    attendance: {
      icon: 'fa-calendar-check',
      color: 'from-secondary to-secondary-glow',
      bgColor: 'bg-secondary/10',
    },
  };

  const config = typeConfig[rule.type];

  return (
    <>
      <Card className="card-hover animate-fade-in border-border/50 shadow-card overflow-hidden">
        <div className={`h-1.5 bg-gradient-to-r ${config.color}`}></div>
        <CardHeader className="bg-gradient-to-br from-card to-muted/20">
          <div className="flex items-start gap-4">
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${config.color} flex items-center justify-center shadow-lg flex-shrink-0 animate-bounce-in`}>
              <i className={`fas ${config.icon} text-2xl text-white`}></i>
            </div>
            <div className="flex-1">
              <CardTitle className="text-2xl md:text-3xl mb-2">{rule.title}</CardTitle>
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${config.bgColor} text-sm`}>
                <i className={`fas ${config.icon}`}></i>
                <span>{rule.type === 'behavior' ? 'قاعدة سلوك' : 'قاعدة مواظبة'}</span>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="bg-muted/30 rounded-xl p-5 border-r-4 border-primary">
            <p className="text-foreground leading-relaxed text-base md:text-lg">{rule.body}</p>
          </div>

          {rule.attachments.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <i className="fas fa-paperclip text-accent"></i>
                <h4 className="font-semibold text-base">المرفقات ({rule.attachments.length})</h4>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {rule.attachments.map((attachment, index) => (
                  <div key={attachment.id} className="animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    {attachment.type === 'image' ? (
                      <div
                        className="group relative aspect-video rounded-xl overflow-hidden cursor-pointer shadow-md border-2 border-border hover:border-primary transition-all duration-300 hover:shadow-primary"
                        onClick={() => setSelectedImage(attachment.url)}
                      >
                        <img
                          src={attachment.url}
                          alt={attachment.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                            <i className="fas fa-search-plus text-white text-2xl"></i>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>

              {/* عرض PDFs بشكل كامل مباشرة */}
              {rule.attachments
                .filter((att) => att.type === 'pdf')
                .map((att) => (
                  <div key={att.id} className="space-y-3 mt-6">
                    <div className="flex items-center justify-between gap-3 p-4 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20 rounded-lg border border-red-200 dark:border-red-800">
                      <div className="flex items-center gap-3">
                        <i className="fas fa-file-pdf text-red-500 text-3xl"></i>
                        <div>
                          <p className="font-bold text-lg">{att.name}</p>
                          <p className="text-sm text-muted-foreground">اضغط للتحميل أو استعرض الملف أدناه</p>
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
                        className="hover:scale-105 transition-transform"
                      >
                        <i className="fas fa-download ml-2"></i>
                        تحميل
                      </Button>
                    </div>
                    
                    {/* عرض PDF بشكل كامل مباشرة */}
                    <div className="w-full border-2 border-red-200 dark:border-red-800 rounded-lg overflow-hidden shadow-xl bg-white dark:bg-gray-900">
                      <iframe
                        src={att.url}
                        className="w-full"
                        style={{ height: '800px', minHeight: '600px' }}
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
            <div className="flex-1 overflow-hidden">
              <iframe
                src={selectedPdf}
                className="w-full h-full border-0"
                title="PDF Viewer"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default RuleCard;
