import { GraduationCap, BookOpen, Eye, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RoleSelectorProps {
  selectedRole: 'teacher' | 'student' | 'guest' | null;
  onSelectRole: (role: 'teacher' | 'student' | 'guest') => void;
}

const roles = [
  {
    id: 'teacher' as const,
    title: 'Teacher',
    description: 'Full access - requires verification with teaching credentials',
    icon: GraduationCap,
    features: ['Upload Notes/PDFs', 'Generate Question Papers', 'Download Papers', 'View Analytics', 'Requires Verification'],
    gradient: 'from-primary to-primary/80',
    requiresVerification: true,
  },
  {
    id: 'student' as const,
    title: 'Student',
    description: 'Practice mode with difficulty-based questions and self-assessment',
    icon: BookOpen,
    features: ['Upload Notes', 'Practice Questions', 'View Difficulty Labels', 'Track Progress'],
    gradient: 'from-success to-success/80',
    requiresVerification: false,
  },
  {
    id: 'guest' as const,
    title: 'Guest',
    description: 'Full access to all features - explore without login',
    icon: Eye,
    features: ['Upload Notes/PDFs', 'Generate Question Papers', 'Download Papers', 'View Analytics', 'No Login Required'],
    gradient: 'from-muted-foreground to-muted-foreground/80',
    requiresVerification: false,
  },
];

const RoleSelector = ({ selectedRole, onSelectRole }: RoleSelectorProps) => {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {roles.map((role) => {
        const Icon = role.icon;
        const isSelected = selectedRole === role.id;
        
        return (
          <button
            key={role.id}
            onClick={() => onSelectRole(role.id)}
            className={cn(
              'group relative overflow-hidden rounded-2xl border-2 p-6 text-left transition-all duration-300',
              isSelected
                ? 'border-primary bg-primary/5 shadow-soft'
                : 'border-border/50 bg-card hover:border-primary/30 hover:shadow-card'
            )}
          >
            {isSelected && (
              <div className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full gradient-bg">
                <svg className="h-3 w-3 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
            
            {role.requiresVerification && (
              <div className="absolute top-4 left-4 flex items-center gap-1 text-xs font-medium text-accent">
                <Lock className="h-3 w-3" />
                Verified
              </div>
            )}
            
            <div className={cn(
              'mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br transition-transform duration-300 group-hover:scale-110',
              role.gradient
            )}>
              <Icon className="h-6 w-6 text-primary-foreground" />
            </div>
            
            <h3 className="mb-2 text-lg font-semibold">{role.title}</h3>
            <p className="mb-4 text-sm text-muted-foreground">{role.description}</p>
            
            <ul className="space-y-2">
              {role.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary/50" />
                  {feature}
                </li>
              ))}
            </ul>
          </button>
        );
      })}
    </div>
  );
};

export default RoleSelector;
