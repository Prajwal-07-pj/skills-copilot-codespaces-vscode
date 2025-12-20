import { Question } from '@/data/mockData';
import { Badge } from '@/components/ui/badge';
import { FileText, HelpCircle } from 'lucide-react';

interface QuestionListProps {
  questions: Question[];
  mode?: 'exam' | 'practice';
}

const QuestionList = ({ questions, mode = 'exam' }: QuestionListProps) => {
  const groupedByTopic = questions.reduce((acc, q) => {
    if (!acc[q.topic]) acc[q.topic] = [];
    acc[q.topic].push(q);
    return acc;
  }, {} as Record<string, Question[]>);

  const getDifficultyVariant = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'easy';
      case 'medium':
        return 'medium';
      case 'hard':
        return 'hard';
      default:
        return 'secondary';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          {mode === 'exam' ? 'Generated Questions' : 'Practice Questions'}
        </h3>
        <Badge variant="secondary" className="gap-1">
          <HelpCircle className="h-3 w-3" />
          {questions.length} questions
        </Badge>
      </div>

      <div className="space-y-6">
        {Object.entries(groupedByTopic).map(([topic, topicQuestions]) => (
          <div key={topic} className="space-y-3">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              <h4 className="font-medium text-primary">{topic}</h4>
            </div>
            
            <div className="space-y-3 pl-6">
              {topicQuestions.map((question, index) => (
                <div
                  key={question.id}
                  className="glass-card rounded-xl p-4 transition-all duration-200 hover:shadow-soft"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start gap-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
                          {index + 1}
                        </span>
                        <p className="text-sm leading-relaxed">{question.text}</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={getDifficultyVariant(question.difficulty)}>
                        {question.difficulty}
                      </Badge>
                      {mode === 'exam' && (
                        <Badge variant="outline" className="font-mono">
                          {question.marks} marks
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuestionList;
