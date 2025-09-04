'use client';

import { useState, useEffect, useCallback } from 'react';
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
import { Bot, LineChart, ShieldOff } from 'lucide-react';
import type { Transaction, RejectedOrder, UserKycStatus } from '@/types';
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
  const [rejectedOrders, setRejectedOrders] = useState<RejectedOrder[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const { toast } = useToast();

  const analyzeAndSetSeverity = useCallback(async (tx: Transaction) => {
    try {
      const result = await analyzeTradingPatterns({
        tradeData: JSON.stringify([tx]),
        kycData: JSON.stringify({ userId: tx.user, riskProfile: 'medium' }),
        marketConditions: 'Stable market with low volatility.',
      });

      let severity: Transaction['severity'] | undefined = undefined;
      if (result.riskScore > 75) {
        severity = 'High';
      } else if (result.riskScore > 40) {
        severity = 'Medium';
      } else if (result.riskScore > 10) {
        severity = 'Low';
      }

      if (severity) {
        setTransactions(prev => prev.map(currentTx => 
            currentTx.id === tx.id ? { ...currentTx, severity } : currentTx
        ));
      }

    } catch (error) {
      console.error('Failed to analyze and set severity', error);
      toast({
        variant: 'destructive',
        title: 'AI Analysis Failed',
        description: 'Could not analyze transaction severity. Please try again later.',
      });
    }
  }, [toast]);

  useEffect(() => {
    let generatedCount = 0;
    const maxGenerations = 10; 
    let timeoutId: NodeJS.Timeout;

    const userKycStatuses: { [key: string]: UserKycStatus } = {
        UserA: 'verified',
        UserB: 'verified',
        UserC: 'expired',
        UserD: 'verified',
        UserE: 'pending_kyc',
    };
    
    const generateNewEntry = () => {
      if (generatedCount >= maxGenerations) {
        return;
      }
      
      const user = `User${String.fromCharCode(65 + Math.floor(Math.random() * 5))}`;
      const kycStatus = userKycStatuses[user];
      const timestamp = new Date().toISOString();
      const asset = ['BTC', 'ETH', 'SOL', 'ADA'][Math.floor(Math.random() * 4)];
      const type = (Math.random() > 0.5 ? 'buy' : 'sell') as 'buy' | 'sell';
      
      let amount: number;
      let price: number;

      // Craft transactions to trigger different severities
      switch (generatedCount) {
          case 2: // High severity: Exceeds single trade limit
              amount = 15;
              price = 45000; // ~₹6,75,000
              break;
          case 5: // Medium severity: Close to single trade limit
              amount = 10;
              price = 38000; // ~₹3,80,000
              break;
          case 7: // High severity: High frequency (will be paired with next one)
          case 8:
              amount = 2;
              price = 34000;
              break;
          case 4: // KYC issue
          case 9: // KYC issue
              // Force a user with KYC issues
              const badUser = generatedCount === 4 ? 'UserC' : 'UserE';
              if (kycStatus === 'verified') {
                // If a good user was picked, swap for a bad one
                const newRejection: RejectedOrder = {
                    referenceId: `REF${Date.now()}-${Math.floor(Math.random() * 1000)}`,
                    timestamp,
                    user: badUser,
                    reason: userKycStatuses[badUser] === 'expired' ? 'KYC Expired' : 'Pending KYC',
                    details: { asset, type, amount: 1, price: 1000 },
                };
                setRejectedOrders((prev) => [newRejection, ...prev]);
                generatedCount++;
                timeoutId = setTimeout(generateNewEntry, 5000);
                return;
              }
              amount = 1;
              price = 1000;
              break;
          default: // Normal / Low severity
              amount = parseFloat((Math.random() * 2).toFixed(2));
              price = 30000 + Math.random() * 5000;
              break;
      }


      if (kycStatus === 'verified') {
        const newTx: Transaction = {
          id: `TXN${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          timestamp,
          user,
          asset,
          type,
          amount,
          price,
          status: 'completed',
        };
        setTransactions((prev) => [newTx, ...prev]);
        analyzeAndSetSeverity(newTx);
      } else {
        const newRejection: RejectedOrder = {
          referenceId: `REF${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          timestamp,
          user,
          reason: kycStatus === 'expired' ? 'KYC Expired' : 'Pending KYC',
          details: { asset, type, amount, price },
        };
        setRejectedOrders((prev) => [newRejection, ...prev]);
      }
      
      generatedCount++;
      // For high-frequency case, generate next one faster
      const delay = (generatedCount === 7) ? 1000 : 5000;
      timeoutId = setTimeout(generateNewEntry, delay);
    };

    timeoutId = setTimeout(generateNewEntry, 500); // Start faster

    return () => clearTimeout(timeoutId);
  }, [analyzeAndSetSeverity]);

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

  const getSeverityBadge = (severity: 'Low' | 'Medium' | 'High') => {
    return {
      Low: 'secondary',
      Medium: 'default',
      High: 'destructive',
    }[severity] as 'secondary' | 'default' | 'destructive';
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
            Real-time feed of KYC-verified trading activity across the platform.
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
                  <TableHead>Status / Severity</TableHead>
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
                      ₹{(tx.amount * tx.price).toLocaleString('en-IN', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                      })}
                      </TableCell>
                      <TableCell>
                        {tx.severity ? (
                            <Badge variant={getSeverityBadge(tx.severity)}>{tx.severity}</Badge>
                        ) : (
                            <Badge variant="outline">Completed</Badge>
                        )}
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
      
      {rejectedOrders.length > 0 && (
        <Card className="mt-6">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <ShieldOff className="h-5 w-5" />
                    <CardTitle>Rejected Orders</CardTitle>
                </div>
                <CardDescription>
                    Trades blocked before execution due to compliance issues like KYC.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-64 overflow-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Reference ID</TableHead>
                                <TableHead>User</TableHead>
                                <TableHead>Timestamp</TableHead>
                                <TableHead>Reason</TableHead>
                                <TableHead className="text-right">Attempted Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {rejectedOrders.map((order) => (
                                <TableRow key={order.referenceId}>
                                    <TableCell className="font-mono text-xs">{order.referenceId}</TableCell>
                                    <TableCell>{order.user}</TableCell>
                                    <TableCell className="text-muted-foreground text-xs">
                                        <ClientOnly>
                                            {new Date(order.timestamp).toLocaleString()}
                                        </ClientOnly>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="destructive">{order.reason}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        ₹{(order.details.amount * order.details.price).toLocaleString('en-IN', {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        })}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
      )}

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
