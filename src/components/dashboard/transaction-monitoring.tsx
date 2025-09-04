
'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Bot, LineChart } from 'lucide-react';
import { DUMMY_TRANSACTIONS } from '@/lib/dummy-data';
import type { Transaction } from '@/types';
import { analyzeTradingPatterns } from '@/ai/flows/analyze-trading-patterns';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter
} from '@/components/ui/dialog';
import { Skeleton } from '../ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { ClientOnly } from '../client-only';
import { ScrollArea } from '../ui/scroll-area';

type AnalysisResult = {
    summary: string;
    riskFactors: string[];
    riskScore: number;
    insights: string;
    recommendations: string;
}

function TransactionMonitoringContent() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    setTransactions(DUMMY_TRANSACTIONS);

    let generatedCount = 0;
    const maxGenerations = 5;
    let timeoutId: NodeJS.Timeout;

    const generateNewTransaction = () => {
      if (generatedCount >= maxGenerations) {
        return;
      }

      const newTx: Transaction = {
        id: `TXN${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        timestamp: new Date().toISOString(),
        user: `User${String.fromCharCode(65 + Math.floor(Math.random() * 5))}`,
        asset: ['BTC', 'ETH', 'SOL', 'ADA'][Math.floor(Math.random() * 4)],
        type: Math.random() > 0.5 ? 'buy' : 'sell',
        amount: parseFloat((Math.random() * 10).toFixed(2)),
        price: 1000 + Math.random() * 30000,
        status: 'pending',
      };
      setTransactions((prev) => [newTx, ...prev]);
      generatedCount++;

      timeoutId = setTimeout(generateNewTransaction, 5000);
    };

    timeoutId = setTimeout(generateNewTransaction, 5000);

    return () => clearTimeout(timeoutId);
  }, []);

  const handleAnalyze = async (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
        const result = await analyzeTradingPatterns({
            tradeData: JSON.stringify([transaction]),
            kycData: JSON.stringify({ userId: transaction.user, riskProfile: 'medium' }),
            marketConditions: 'Stable market with low volatility.'
        });
        setAnalysisResult(result);
    } catch (error) {
        console.error("AI Analysis failed:", error);
        toast({
            variant: "destructive",
            title: "Analysis Failed",
            description: "Could not get a response from the AI model.",
        })
        setSelectedTransaction(null);
    } finally {
        setIsAnalyzing(false);
    }
  }

  const getStatusBadge = (status: 'completed' | 'pending' | 'flagged') => {
    return {
      completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      flagged: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    }[status];
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
              <LineChart className="h-5 w-5" />
              <CardTitle>Live Transaction Feed</CardTitle>
          </div>
          <CardDescription>
            Real-time feed of trading activity across the platform.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-96 overflow-auto">
              <Table>
              <TableHeader>
                  <TableRow>
                  <TableHead>Transaction ID</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>Asset</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
              </TableHeader>
              <TableBody>
                  {transactions.map((tx) => (
                  <TableRow key={tx.id}>
                      <TableCell className="font-mono text-xs">{tx.id}</TableCell>
                      <TableCell>{tx.user}</TableCell>
                      <TableCell className="text-muted-foreground text-xs">
                          <ClientOnly>
                              {new Date(tx.timestamp).toLocaleString()}
                          </ClientOnly>
                      </TableCell>
                      <TableCell>{tx.asset}</TableCell>
                      <TableCell>
                      ${(tx.amount * tx.price).toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                      })}
                      </TableCell>
                      <TableCell>
                      <Badge className={getStatusBadge(tx.status)}>{tx.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                      <Button variant="ghost" size="sm" onClick={() => handleAnalyze(tx)}>
                          <Bot className="mr-2 h-4 w-4" />
                          Analyze
                      </Button>
                      </TableCell>
                  </TableRow>
                  ))}
              </TableBody>
              </Table>
          </div>
        </CardContent>
      </Card>
      <Dialog open={!!selectedTransaction} onOpenChange={(isOpen) => !isOpen && setSelectedTransaction(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>AI Analysis for {selectedTransaction?.id}</DialogTitle>
            <DialogDescription>
              AI-powered insights into potential compliance risks.
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-[60vh] pr-6">
            <div className="grid gap-4 py-4">
                {isAnalyzing ? (
                    <div className="space-y-4">
                        <Skeleton className="h-4 w-1/3" />
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                ) : analysisResult ? (
                <div className="space-y-4 text-sm">
                    <div>
                        <h4 className="font-semibold">Summary</h4>
                        <p className="text-muted-foreground">{analysisResult.summary}</p>
                    </div>
                    <div>
                        <h4 className="font-semibold">Risk Score</h4>
                        <p className="font-bold text-lg text-primary">{analysisResult.riskScore}/100</p>
                    </div>
                    <div>
                        <h4 className="font-semibold">Risk Factors</h4>
                        <div className="flex flex-wrap gap-2 mt-1">
                            {analysisResult.riskFactors.map(factor => <Badge variant="secondary" key={factor}>{factor}</Badge>)}
                        </div>
                    </div>
                    <div>
                        <h4 className="font-semibold">Insights</h4>
                        <p className="text-muted-foreground">{analysisResult.insights}</p>
                    </div>
                    <div>
                        <h4 className="font-semibold">Recommendations</h4>
                        <p className="text-muted-foreground">{analysisResult.recommendations}</p>
                    </div>
                </div>
                ) : (
                    <p>No analysis available.</p>
                )}
            </div>
          </ScrollArea>
          <DialogFooter>
            <Button onClick={() => setSelectedTransaction(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function TransactionMonitoring() {
  return <TransactionMonitoringContent />;
}
