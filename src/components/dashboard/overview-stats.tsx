import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Activity, AlertTriangle, ShieldCheck, FileText } from 'lucide-react';

const stats = [
  {
    title: 'Transactions Monitored',
    value: '1,250,693',
    change: '+5.2% this week',
    icon: Activity,
  },
  {
    title: 'Active Alerts',
    value: '87',
    change: '-2.1% this week',
    icon: AlertTriangle,
  },
  {
    title: 'Compliance Score',
    value: '98.5%',
    change: '+0.5% this month',
    icon: ShieldCheck,
  },
  {
    title: 'Reports Generated',
    value: '42',
    change: '5 new this month',
    icon: FileText,
  },
];

export function OverviewStats() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
