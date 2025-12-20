import { CheckCircle2, BookOpen, FileText, BarChart3 } from 'lucide-react';
import { ExtractedData } from '@/data/mockData';

interface ExtractedInfoProps {
  data: ExtractedData;
}

const ExtractedInfo = ({ data }: ExtractedInfoProps) => {
  const stats = [
    {
      label: 'Chapters Detected',
      value: data.chapters.length,
      icon: BookOpen,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      label: 'Topics Found',
      value: data.topics,
      icon: FileText,
      color: 'text-success',
      bgColor: 'bg-success/10',
    },
    {
      label: 'Word Count',
      value: data.wordCount.toLocaleString(),
      icon: BarChart3,
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
  ];

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex items-center gap-2">
        <CheckCircle2 className="h-5 w-5 text-success" />
        <span className="font-medium text-success">Notes extracted successfully!</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="glass-card rounded-xl p-4"
            >
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="glass-card rounded-xl p-4">
        <h4 className="mb-3 font-medium">Detected Chapters</h4>
        <div className="flex flex-wrap gap-2">
          {data.chapters.map((chapter, index) => (
            <span
              key={index}
              className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
            >
              {chapter}
            </span>
          ))}
        </div>
      </div>

      <div className="glass-card rounded-xl p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Difficulty Balance</span>
          <span className={`rounded-full px-3 py-1 text-sm font-medium ${
            data.difficultyBalance === 'Good' 
              ? 'bg-success/10 text-success' 
              : data.difficultyBalance === 'Moderate'
              ? 'bg-accent/10 text-accent'
              : 'bg-destructive/10 text-destructive'
          }`}>
            {data.difficultyBalance}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ExtractedInfo;
