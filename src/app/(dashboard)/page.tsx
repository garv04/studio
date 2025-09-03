import { OverviewStats } from '@/components/dashboard/overview-stats';
import { AlertsPanel } from '@/components/dashboard/alerts-panel';
import { RiskAnalysisChart } from '@/components/dashboard/risk-analysis-chart';
import { Button } from '@/components/ui/button';
import { Download, ArrowRight } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
       <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Compliance Summary</h1>
          <p className="text-muted-foreground">
            A high-level overview of your platform's compliance health.
          </p>
        </div>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Download Report
        </Button>
      </div>
      <OverviewStats />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RiskAnalysisChart />
        <Card>
            <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>A summary of recent transactions and alerts.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="rounded-md border p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-semibold">Transaction Feed</h3>
                            <p className="text-sm text-muted-foreground">Monitor live trading activity.</p>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                            <Link href="/transactions">
                                View All
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                </div>
                 <div className="rounded-md border p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-semibold">Alerts & Violations</h3>
                            <p className="text-sm text-muted-foreground">Review potential compliance violations.</p>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                             <Link href="/alerts">
                                View All
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
      </div>
       <div className="grid grid-cols-1 gap-6">
         <AlertsPanel />
       </div>
    </div>
  );
}
