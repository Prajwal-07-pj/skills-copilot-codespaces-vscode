import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import UploadPanel from '@/components/UploadPanel';
import ExtractedInfo from '@/components/ExtractedInfo';
import QuestionList from '@/components/QuestionList';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { paperLanguages, ExtractedData, Question, examTemplates, examTemplateQuestions, mockQuestions } from '@/data/mockData';
import { extractDataFromText } from '@/lib/generator';
import { Sparkles, Loader2, BookOpen, Target, Trophy, Languages } from 'lucide-react';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [uploadedText, setUploadedText] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showQuestions, setShowQuestions] = useState(false);
  const [language, setLanguage] = useState<string>(paperLanguages[0]);
  const [generatedQuestions, setGeneratedQuestions] = useState<Question[]>([]);
  const [extractedData, setExtractedData] = useState<ExtractedData | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      if (parsed.role !== 'student') {
        navigate(`/dashboard/${parsed.role}`);
      }
      setUser(parsed);
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleUploadComplete = (fileName: string, contentText?: string) => {
    setUploadedFile(fileName);
    setUploadedText(contentText || null);
    if (contentText && contentText.trim()) {
      setExtractedData(extractDataFromText(contentText));
      // Auto-generate dummy practice questions when file is uploaded
      setGeneratedQuestions(mockQuestions);
      setShowQuestions(true);
    } else {
      setExtractedData(null);
      setShowQuestions(false);
    }
  };

  const handleGeneratePractice = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      const tpl = examTemplates[0];
      const qs = tpl ? (examTemplateQuestions[tpl.id] || []) : [];
      setGeneratedQuestions(qs);
      setShowQuestions(true);
    }, 2500);
  };

  if (!user) return null;

  const practiceStats = [
    { label: 'Questions Practiced', value: '45', icon: BookOpen, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Accuracy Rate', value: '78%', icon: Target, color: 'text-success', bg: 'bg-success/10' },
    { label: 'Topics Mastered', value: '6', icon: Trophy, color: 'text-accent', bg: 'bg-accent/10' },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar user={user} onLogout={handleLogout} />

      <main className="flex-1 bg-gradient-to-br from-success/5 via-background to-background p-4 sm:p-6 lg:p-8">
        <div className="container mx-auto max-w-7xl space-y-8">
          {/* Header */}
          <div className="animate-fade-in rounded-3xl bg-gradient-to-r from-success/15 via-background to-background p-6 shadow-soft">
            <h1 className="text-2xl font-bold sm:text-3xl">
              Welcome, <span className="gradient-text">{user.name}</span>
            </h1>
            <p className="mt-1 text-muted-foreground">
              Dedicated practice environment with multi-language question sets.
            </p>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-success/10 px-4 py-2 text-xs font-medium text-success">
              Practice Mode Only
            </div>
          </div>

          {/* Practice Stats */}
          <div className="grid gap-4 sm:grid-cols-3 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            {practiceStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="glass-card rounded-2xl p-6">
                  <div className="flex items-center gap-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg}`}>
                      <Icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Main Content */}
          <div className="grid gap-6 lg:grid-cols-2 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="space-y-6">
              <div className="glass-card rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Upload Your Notes</h3>
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">Language: {language}</span>
                </div>
                <UploadPanel onUploadComplete={handleUploadComplete} />
                <div className="space-y-2">
                  <p className="text-sm font-semibold flex items-center gap-2">
                    <Languages className="h-4 w-4" /> Output Language
                  </p>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      {paperLanguages.map((lang) => (
                        <SelectItem key={lang} value={lang}>
                          {lang}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">Practice questions will be adapted to this language.</p>
                </div>
              </div>

              {uploadedFile && extractedData && (
                <div className="glass-card rounded-2xl p-6">
                  <h3 className="mb-4 text-lg font-semibold">Extracted Information</h3>
                  <ExtractedInfo data={extractedData} />
                </div>
              )}

              {uploadedFile && !showQuestions && (
                <Button
                  size="lg"
                  className="w-full"
                  onClick={handleGeneratePractice}
                  disabled={isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Generating Practice Questions...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5" />
                      Start Practice Session
                    </>
                  )}
                </Button>
              )}
            </div>

            <div>
              {showQuestions && (
                <div className="glass-card rounded-2xl p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span className="rounded-full bg-success/10 px-3 py-1 font-medium text-success">Practice Mode</span>
                    <span className="rounded-full bg-muted px-3 py-1 font-medium">Language: {language}</span>
                  </div>
                  <QuestionList questions={generatedQuestions.length ? generatedQuestions : []} mode="practice" />
                </div>
              )}

              {!showQuestions && (
                <div className="glass-card rounded-2xl p-6">
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
                      <BookOpen className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold">Ready to Practice?</h3>
                    <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                      Upload your notes and we'll generate practice questions tailored to your content with difficulty labels.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default StudentDashboard;
