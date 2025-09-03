import { TransactionMonitoring } from '@/components/dashboard/transaction-monitoring';

export default function TransactionsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Transaction Feed</h1>
        <p className="text-muted-foreground">
          Live or simulated list of recent trades with details.
        </p>
      </div>
      <TransactionMonitoring />
    </div>
  );
}
