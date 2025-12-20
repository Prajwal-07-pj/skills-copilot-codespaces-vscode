import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Mail, Lock, ArrowRight, Loader2, FileUp, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface LoginFormProps {
  onSubmit: (email: string, password: string, teacherDocUrl?: string) => void;
  isLoading?: boolean;
  selectedRole?: 'teacher' | 'student' | 'guest' | null;
}

const LoginForm = ({ onSubmit, isLoading, selectedRole }: LoginFormProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [teacherDocUrl, setTeacherDocUrl] = useState<string | null>(null);
  const [docFileName, setDocFileName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRole === 'teacher' && !teacherDocUrl) {
      alert('Please upload teacher verification document to proceed');
      return;
    }
    onSubmit(email, password, teacherDocUrl || undefined);
  };

  const handleDocumentUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // In a real app, this would upload to a server
      const reader = new FileReader();
      reader.onload = (event) => {
        setTeacherDocUrl(event.target?.result as string);
        setDocFileName(file.name);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="email" className="text-sm font-medium">
          Email Address
        </Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 pl-10"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="password" className="text-sm font-medium">
          Password
        </Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-12 pl-10"
            required
          />
        </div>
      </div>

      {selectedRole === 'teacher' && (
        <div className="space-y-3">
          <Alert className="border-accent/50 bg-accent/5">
            <AlertCircle className="h-4 w-4 text-accent" />
            <AlertDescription className="text-sm">
              Teacher verification required: Upload valid documentation (ID, certificate, or credentials) to verify your teaching status.
            </AlertDescription>
          </Alert>
          
          <div className="space-y-2">
            <Label htmlFor="teacher-doc" className="text-sm font-medium">
              Teacher Verification Document
            </Label>
            <div className="relative">
              <FileUp className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="teacher-doc"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                onChange={handleDocumentUpload}
                className="h-12 pl-10 file:mr-4 file:rounded-md file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-semibold file:text-primary-foreground hover:file:bg-primary/90"
                required
              />
            </div>
            {docFileName && (
              <p className="text-xs text-green-600 flex items-center gap-2">
                ✓ Document uploaded: {docFileName}
              </p>
            )}
          </div>
        </div>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Signing in...
          </>
        ) : (
          <>
            Sign In
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        {selectedRole === 'teacher' 
          ? 'Please verify your teacher status with valid documentation'
          : 'Demo: Use any email and password to login'}
      </p>
    </form>
  );
};

export default LoginForm;
