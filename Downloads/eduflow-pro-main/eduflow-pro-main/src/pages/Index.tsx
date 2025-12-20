import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { 
  GraduationCap, 
  FileText, 
  Sparkles, 
  Download, 
  Users, 
  BookOpen,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

const Index = () => {
  const features = [
    {
      icon: FileText,
      title: 'Smart PDF Upload',
      description: 'Upload your notes in PDF, DOC, or TXT format. Our AI extracts and analyzes the content automatically.',
    },
    {
      icon: Sparkles,
      title: 'AI Question Generation',
      description: 'Generate diverse questions with proper difficulty distribution — Easy, Medium, and Hard.',
    },
    {
      icon: Download,
      title: 'Export & Download',
      description: 'Download professionally formatted question papers in PDF format, ready for printing.',
    },
    {
      icon: Users,
      title: 'Role-Based Access',
      description: 'Teachers create exams, students practice with difficulty labels, guests explore demos.',
    },
    {
      icon: BookOpen,
      title: 'Practice Mode',
      description: 'Students can practice with generated questions and track their progress.',
    },
    {
      icon: GraduationCap,
      title: 'Exam Blueprint',
      description: 'Create structured papers with proper marks distribution and section organization.',
    },
  ];

  const stats = [
    { value: '10K+', label: 'Papers Generated' },
    { value: '50K+', label: 'Questions Created' },
    { value: '1000+', label: 'Active Users' },
    { value: '98%', label: 'Satisfaction Rate' },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden hero-gradient px-4 py-20 sm:py-32">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
          </div>
          
          <div className="container relative mx-auto max-w-6xl text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl gradient-bg shadow-glow animate-float">
              <GraduationCap className="h-8 w-8 text-primary-foreground" />
            </div>
            
            <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl animate-slide-up">
              AI-Powered <span className="gradient-text">Question Paper</span>
              <br />Generator for Educators
            </h1>
            
            <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Transform your teaching notes into professionally structured exam papers. 
              Let AI handle the heavy lifting while you focus on educating.
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Button asChild size="xl">
                <Link to="/login">
                  Get Started Free
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl">
                <Link to="/login">
                  View Demo
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              {stats.map((stat) => (
                <div key={stat.label} className="glass-card rounded-2xl p-4">
                  <p className="text-2xl font-bold gradient-text sm:text-3xl">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="px-4 py-20">
          <div className="container mx-auto max-w-6xl">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
                Everything You Need to <span className="gradient-text">Create Exams</span>
              </h2>
              <p className="mx-auto max-w-2xl text-muted-foreground">
                A complete toolkit for educators to generate, customize, and export 
                professional question papers in minutes.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="group glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-elevated"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="px-4 py-20 hero-gradient">
          <div className="container mx-auto max-w-6xl">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
                How It <span className="gradient-text">Works</span>
              </h2>
              <p className="mx-auto max-w-2xl text-muted-foreground">
                Three simple steps to generate your perfect question paper
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-3">
              {[
                { step: '01', title: 'Upload Notes', desc: 'Drop your PDF, DOC, or TXT files containing teaching material' },
                { step: '02', title: 'AI Analysis', desc: 'Our AI extracts topics, identifies key concepts, and analyzes content' },
                { step: '03', title: 'Generate & Download', desc: 'Get a structured question paper with varied difficulty levels' },
              ].map((item, index) => (
                <div key={item.step} className="relative text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full gradient-bg text-xl font-bold text-primary-foreground shadow-glow">
                    {item.step}
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                  
                  {index < 2 && (
                    <div className="absolute right-0 top-8 hidden w-1/2 border-t-2 border-dashed border-primary/30 sm:block" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 py-20">
          <div className="container mx-auto max-w-4xl">
            <div className="glass-card overflow-hidden rounded-3xl">
              <div className="relative p-8 sm:p-12 lg:p-16">
                <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
                <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
                
                <div className="relative text-center">
                  <h2 className="mb-4 text-2xl font-bold sm:text-3xl lg:text-4xl">
                    Ready to Transform Your Exam Creation?
                  </h2>
                  <p className="mx-auto mb-8 max-w-xl text-muted-foreground">
                    Join thousands of educators who save hours every week with AI-powered question paper generation.
                  </p>
                  
                  <div className="mb-8 flex flex-wrap items-center justify-center gap-4">
                    {['No credit card required', 'Free forever for basic use', 'Setup in 2 minutes'].map((item) => (
                      <span key={item} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-success" />
                        {item}
                      </span>
                    ))}
                  </div>
                  
                  <Button asChild size="xl">
                    <Link to="/login">
                      Start Creating Papers
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
