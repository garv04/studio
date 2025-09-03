import { OverviewStats } from '@/components/dashboard/overview-stats';
import { TransactionMonitoring } from '@/components/dashboard/transaction-monitoring';
import { AlertsPanel } from '@/components/dashboard/alerts-panel';
import { RiskAnalysisChart } from '@/components/dashboard/risk-analysis-chart';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
       <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Compliance Overview</h1>
          <p className="text-muted-foreground">
            Here's a snapshot of your platform's compliance health.
          </p>
        </div>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Download Report
        </Button>
      </div>
      <OverviewStats />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <TransactionMonitoring />
        <div className="flex flex-col gap-6">
            <RiskAnalysisChart />
            <AlertsPanel />
        </div>
      </div>
    </div>
  );
}
