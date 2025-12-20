import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import UploadPanel from '@/components/UploadPanel';
import ExtractedInfo from '@/components/ExtractedInfo';
import QuestionList from '@/components/QuestionList';
import PaperPreview from '@/components/PaperPreview';
import AnalyticsCard from '@/components/AnalyticsCard';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { examTemplates, examTemplateQuestions, paperLanguages, ExtractedData, Question, mockQuestions } from '@/data/mockData';
import { extractDataFromText, generateQuestionsFromText } from '@/lib/generator';
import { FileUp, FileText, Eye, BarChart3, Sparkles, Loader2, Languages, LayoutTemplate, Zap } from 'lucide-react';

const TeacherDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [uploadedText, setUploadedText] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showQuestions, setShowQuestions] = useState(false);
  const [activeTab, setActiveTab] = useState<'upload' | 'questions' | 'preview'>('upload');
  const [selectedTemplateId, setSelectedTemplateId] = useState('');
  const [selectedMode, setSelectedMode] = useState<'exam' | 'practice'>('exam');
  const [language, setLanguage] = useState<string>(paperLanguages[0]);
  const [generatedQuestions, setGeneratedQuestions] = useState<Question[]>([]);
  const [extractedData, setExtractedData] = useState<ExtractedData | null>(null);

  const selectedTemplate = examTemplates.find((tpl) => tpl.id === selectedTemplateId);
  const templateQuestions = selectedTemplateId ? (examTemplateQuestions[selectedTemplateId] || []) : [];

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      if (parsed.role !== 'teacher') {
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
    setActiveTab('upload');
    if (contentText && contentText.trim()) {
      setExtractedData(extractDataFromText(contentText));
      // Auto-generate dummy questions when file is uploaded
      const questionsToUse = selectedTemplateId && templateQuestions.length > 0 ? templateQuestions : mockQuestions;
      setGeneratedQuestions(questionsToUse);
      setShowQuestions(true);
    } else {
      setExtractedData(null);
      setShowQuestions(false);
    }
  };

  const handleGenerateQuestions = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedQuestions(templateQuestions);
      setShowQuestions(true);
      setActiveTab('preview');
    }, 2500);
  };

  if (!user) return null;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar user={user} onLogout={handleLogout} />

      <main className="flex-1 bg-gradient-to-br from-primary/5 via-background to-background p-4 sm:p-6 lg:p-8">
        <div className="container mx-auto max-w-7xl space-y-8">
          {/* Header */}
          <div className="animate-fade-in rounded-3xl bg-gradient-to-r from-primary/15 via-background to-background p-6 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold sm:text-3xl">
                  Welcome, <span className="gradient-text">{user.name}</span>
                </h1>
                <p className="mt-2 text-muted-foreground">
                  Design exam-ready and practice-ready papers with verified teacher controls.
                </p>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-primary/10 px-4 py-3 text-sm font-medium text-primary">
                <Zap className="h-4 w-4" /> Dual Mode · Multi-language · Templates
              </div>
            </div>
          </div>

          {/* Analytics */}
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <AnalyticsCard />
          </div>

          {/* Main Content */}
          <Tabs value={activeTab} onValueChange={(val) => setActiveTab(val as typeof activeTab)} className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="upload" className="gap-2">
                <FileUp className="h-4 w-4" />
                Upload
              </TabsTrigger>
              <TabsTrigger value="questions" className="gap-2" disabled={!showQuestions}>
                <FileText className="h-4 w-4" />
                Questions
              </TabsTrigger>
              <TabsTrigger value="preview" className="gap-2" disabled={!showQuestions}>
                <Eye className="h-4 w-4" />
                Preview
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upload" className="mt-6 space-y-6">
              <div className="grid gap-6 lg:grid-cols-3">
                <div className="glass-card rounded-2xl p-6 space-y-4 lg:col-span-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                    <LayoutTemplate className="h-4 w-4" /> Predefined Exam Templates
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    {examTemplates.map((template) => (
                      <button
                        key={template.id}
                        onClick={() => setSelectedTemplateId(template.id)}
                        className={`rounded-2xl border p-4 text-left transition-all duration-200 ${
                          selectedTemplateId === template.id
                            ? 'border-primary bg-primary/5 shadow-soft'
                            : 'border-border bg-card hover:border-primary/40'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-semibold">{template.name}</p>
                            <p className="text-xs text-muted-foreground">{template.examType} · {template.board}</p>
                          </div>
                          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                            {template.duration}
                          </span>
                        </div>
                        <div className="mt-3 grid gap-2 text-xs text-muted-foreground">
                          <p>Max Marks: {template.maxMarks}</p>
                          <p>Language: {template.recommendedLanguage}</p>
                          <p>Sections: {template.sections.map((s) => s.title).join(', ')}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="glass-card rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold">Mode</p>
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">Dual</span>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant={selectedMode === 'exam' ? 'default' : 'outline'}
                        className="flex-1"
                        onClick={() => setSelectedMode('exam')}
                      >
                        Exam Mode
                      </Button>
                      <Button
                        variant={selectedMode === 'practice' ? 'default' : 'outline'}
                        className="flex-1"
                        onClick={() => setSelectedMode('practice')}
                      >
                        Practice Mode
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Exam mode includes marks & sectioning, practice mode focuses on quick drills.
                    </p>
                  </div>

                  <div className="glass-card rounded-2xl p-5 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <Languages className="h-4 w-4" /> Output Language
                    </div>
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
                    <p className="text-xs text-muted-foreground">
                      Generate question papers in the selected language.
                    </p>
                  </div>
                </div>
              </div>

              {/* Template demo questions */}
              <div className="glass-card rounded-2xl p-6 border border-dashed border-primary/30">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-primary">Template Demo Questions</p>
                    <p className="text-xs text-muted-foreground">
                      {selectedTemplate ? 'Preview of questions bundled with this format.' : 'Select a template card to see demo questions.'}
                    </p>
                  </div>
                  {selectedTemplate && (
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">{selectedTemplate.name}</span>
                  )}
                </div>
                <QuestionList questions={(generatedQuestions.length ? generatedQuestions : templateQuestions).slice(0, 5)} mode={selectedMode} />
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <div className="space-y-6">
                  <div className="glass-card rounded-2xl p-6">
                    <h3 className="mb-4 text-lg font-semibold">Upload Notes</h3>
                    <UploadPanel onUploadComplete={handleUploadComplete} />
                  </div>
                </div>

                <div className="space-y-6">
                  {uploadedFile && (
                    <>
                      {extractedData && (
                        <div className="glass-card rounded-2xl p-6">
                          <h3 className="mb-4 text-lg font-semibold">Extracted Information</h3>
                          <ExtractedInfo data={extractedData} />
                        </div>
                      )}

                      <Button
                        size="lg"
                        className="w-full"
                        onClick={handleGenerateQuestions}
                        disabled={isGenerating}
                      >
                        {isGenerating ? (
                          <>
                            <Loader2 className="h-5 w-5 animate-spin" />
                            Generating Questions...
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-5 w-5" />
                            Generate Question Paper
                          </>
                        )}
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="questions" className="mt-6">
              <div className="glass-card rounded-2xl p-6">
                <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  {selectedTemplate && (
                    <span className="rounded-full bg-primary/10 px-3 py-1 font-medium text-primary">{selectedTemplate.name}</span>
                  )}
                  <span className="rounded-full bg-muted px-3 py-1 font-medium">{selectedMode === 'exam' ? 'Exam Mode' : 'Practice Mode'}</span>
                  <span className="rounded-full bg-muted px-3 py-1 font-medium">Language: {language}</span>
                </div>
                {generatedQuestions.length > 0 ? (
                  <QuestionList questions={generatedQuestions} mode={selectedMode} />
                ) : (
                  <div className="py-8 text-center text-muted-foreground">
                    <p>Upload a file to see generated questions</p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="preview" className="mt-6">
              {generatedQuestions.length > 0 ? (
                <PaperPreview
                  questions={generatedQuestions}
                  mode={selectedMode}
                  language={language}
                  templateTitle={`${selectedTemplate ? selectedTemplate.name : 'Custom Syllabus'} | ${selectedMode === 'exam' ? 'Exam Paper' : 'Practice Set'}`}
                  durationOverride={selectedTemplate?.duration}
                  maxMarksOverride={selectedTemplate?.maxMarks}
                  instructionsOverride={selectedTemplate?.instructions}
                />
              ) : (
                <div className="glass-card rounded-2xl p-12 text-center text-muted-foreground">
                  <p>Upload a file to preview the question paper</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TeacherDashboard;
