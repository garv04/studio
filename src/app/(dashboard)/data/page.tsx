'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Bot, Loader2, Sparkles } from 'lucide-radix-icons';
import { generateDummyTradeData } from '@/ai/flows/generate-dummy-trade-data';
import { useToast } from '@/hooks/use-toast';

export default function DataPage() {
    const [prompt, setPrompt] = useState('Generate 5 sample trades for BTC and ETH with various users, including some large volume trades.');
    const [isLoading, setIsLoading] = useState(false);
    const [generatedData, setGeneratedData] = useState('');
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setGeneratedData('');

        try {
            const result = await generateDummyTradeData({ prompt });
            setGeneratedData(JSON.stringify(JSON.parse(result.tradeData), null, 2));
        } catch (error) {
            console.error(error);
            toast({
                variant: 'destructive',
                title: 'Data Generation Failed',
                description: 'Could not generate dummy data. Please try again.',
            });
        } finally {
            setIsLoading(false);
        }
    };


  return (
    <div className="space-y-6">
       <div>
          <h1 className="text-2xl font-bold tracking-tight">Data Simulation</h1>
          <p className="text-muted-foreground">
            Use AI to generate dummy trade data for analysis and testing compliance rules.
          </p>
        </div>
        <form onSubmit={handleSubmit}>
            <Card>
                <CardHeader>
                    <CardTitle>Generate Trade Data</CardTitle>
                    <CardDescription>Describe the data you want to create. Be specific about assets, volume, or user behavior.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="grid w-full gap-2">
                        <Label htmlFor="prompt">Data Generation Prompt</Label>
                        <Textarea 
                            id="prompt"
                            placeholder="e.g., Generate 10 trades with high volatility for a new token..."
                            rows={4}
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            disabled={isLoading}
                        />
                     </div>
                     {generatedData && (
                        <div className="space-y-2">
                             <Label>Generated Data (JSON)</Label>
                            <div className="rounded-md border bg-secondary/50 p-4 max-h-80 overflow-auto">
                                <pre className="text-sm whitespace-pre-wrap">{generatedData}</pre>
                            </div>
                        </div>
                     )}
                </CardContent>
                <CardFooter>
                    <Button type="submit" disabled={isLoading}>
                        {isLoading ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                            <Sparkles className="mr-2 h-4 w-4" />
                        )}
                        Generate Data
                    </Button>
                </CardFooter>
            </Card>
        </form>
    </div>
  );
}
