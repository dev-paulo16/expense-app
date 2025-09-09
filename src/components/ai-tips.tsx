'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Sparkles } from 'lucide-react';
import { personalizedSpendingTips } from '@/ai/flows/personalized-spending-tips';
import type { Transaction } from '@/lib/types';
import { Skeleton } from './ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

interface AITipsProps {
  transactions: Transaction[];
  totalIncome: number;
}

export function AITips({ transactions, totalIncome }: AITipsProps) {
  const [tips, setTips] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetTips = async () => {
    setLoading(true);
    setError(null);
    setTips([]);

    const expenses = transactions
      .filter(tx => tx.type === 'expense')
      .map(tx => ({ category: tx.category, amount: tx.amount }));

    if (expenses.length === 0 || totalIncome === 0) {
        setError("Not enough data for analysis. Please add more income and expense transactions.");
        setLoading(false);
        return;
    }

    try {
      const result = await personalizedSpendingTips({ income: totalIncome, expenses });
      setTips(result.tips);
    } catch (e) {
      console.error(e);
      setError('An error occurred while generating tips. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center gap-2">
          <Sparkles className="text-primary" />
          AI-Powered Insights
        </CardTitle>
        <CardDescription>Get personalized tips to improve your financial health.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          {loading && (
            <>
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-4/5" />
              <Skeleton className="h-8 w-full" />
            </>
          )}
          {error && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {!loading && tips.length > 0 && (
            <ul className="space-y-3">
              {tips.map((tip, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Lightbulb className="h-5 w-5 mt-1 text-yellow-500 flex-shrink-0" />
                  <span className="text-sm text-foreground/90">{tip}</span>
                </li>
              ))}
            </ul>
          )}
           {!loading && tips.length === 0 && !error && (
            <div className="text-center text-muted-foreground p-4 rounded-lg bg-muted/50">
                <p>Click the button below to generate your personalized spending tips!</p>
            </div>
           )}
        </div>
        <Button onClick={handleGetTips} disabled={loading} className="w-full mt-4">
          {loading ? 'Analyzing...' : 'Generate Tips'}
        </Button>
      </CardContent>
    </Card>
  );
}
