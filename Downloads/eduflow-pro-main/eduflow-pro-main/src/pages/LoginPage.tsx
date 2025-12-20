import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import RoleSelector from '@/components/RoleSelector';
import LoginForm from '@/components/LoginForm';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

const LoginPage = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<'teacher' | 'student' | 'guest' | null>(null);
  const [step, setStep] = useState<'role' | 'credentials'>('role');
  const [isLoading, setIsLoading] = useState(false);

  const handleRoleSelect = (role: 'teacher' | 'student' | 'guest') => {
    setSelectedRole(role);
  };

  const handleContinue = () => {
    if (selectedRole === 'guest') {
      // Guest goes directly to dashboard
      localStorage.setItem('user', JSON.stringify({ name: 'Guest User', role: 'guest' }));
      toast.success('Welcome, Guest!', {
        description: 'You have limited access to explore the platform.',
      });
      navigate('/dashboard/guest');
    } else {
      setStep('credentials');
    }
  };

  const handleLogin = (email: string, password: string, teacherDocUrl?: string) => {
    setIsLoading(true);
    
    // Simulate login delay
    setTimeout(() => {
      const name = email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1);
      const userData: any = { name, role: selectedRole, email };
      
      // Store teacher verification document if provided
      if (selectedRole === 'teacher' && teacherDocUrl) {
        userData.verificationDoc = teacherDocUrl;
        userData.verificationStatus = 'pending';
      }
      
      localStorage.setItem('user', JSON.stringify(userData));
      
      const message = selectedRole === 'teacher' 
        ? 'Your teacher verification is pending review. Full access will be granted after approval.'
        : `Logged in as ${selectedRole}.`;
      
      toast.success(`Welcome back, ${name}!`, {
        description: message,
      });
      
      navigate(`/dashboard/${selectedRole}`);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      
      <main className="flex flex-1 items-center justify-center p-4 hero-gradient">
        <div className="w-full max-w-3xl animate-slide-up">
          <div className="glass-card rounded-3xl p-8 shadow-elevated">
            {step === 'role' ? (
              <div className="space-y-8">
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl gradient-bg shadow-glow">
                    <Sparkles className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <h1 className="text-2xl font-bold sm:text-3xl">Choose Your Role</h1>
                  <p className="mt-2 text-muted-foreground">
                    Select how you want to use ExamCraft
                  </p>
                </div>

                <RoleSelector selectedRole={selectedRole} onSelectRole={handleRoleSelect} />

                <div className="flex justify-center">
                  <Button
                    size="lg"
                    onClick={handleContinue}
                    disabled={!selectedRole}
                    className="min-w-[200px]"
                  >
                    Continue
                  </Button>
                </div>
              </div>
            ) : (
              <div className="mx-auto max-w-md space-y-6">
                <button
                  onClick={() => setStep('role')}
                  className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to role selection
                </button>

                <div className="text-center">
                  <h1 className="text-2xl font-bold">
                    Sign in as <span className="capitalize text-primary">{selectedRole}</span>
                  </h1>
                  <p className="mt-2 text-muted-foreground">
                    Enter your credentials to continue
                  </p>
                </div>

                <LoginForm onSubmit={handleLogin} isLoading={isLoading} selectedRole={selectedRole} />
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default LoginPage;
