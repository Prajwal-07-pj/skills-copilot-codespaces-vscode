import { BarChart3, TrendingUp, FileText, Users } from 'lucide-react';

const stats = [
  {
    label: 'Papers Generated',
    value: '24',
    change: '+12%',
    icon: FileText,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  {
    label: 'Questions Created',
    value: '186',
    change: '+8%',
    icon: BarChart3,
    color: 'text-success',
    bgColor: 'bg-success/10',
  },
  {
    label: 'Active Students',
    value: '45',
    change: '+15%',
    icon: Users,
    color: 'text-accent',
    bgColor: 'bg-accent/10',
  },
];

const AnalyticsCard = () => {
  return (
    <div className="glass-card rounded-2xl p-6">
      <h3 className="mb-6 text-lg font-semibold">Quick Analytics</h3>
      
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-xl bg-muted/50 p-4 transition-all duration-200 hover:bg-muted"
            >
              <div className="flex items-center justify-between">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <span className="flex items-center gap-1 text-xs font-medium text-success">
                  <TrendingUp className="h-3 w-3" />
                  {stat.change}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AnalyticsCard;
