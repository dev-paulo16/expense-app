'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, ArrowUpCircle, ArrowDownCircle, Scale } from 'lucide-react';
import type { Transaction } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

interface SummaryCardsProps {
  transactions: Transaction[];
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export function SummaryCards({ transactions }: SummaryCardsProps) {
  const { income, expenses, balance } = useMemo(() => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    const balance = income - expenses;
    return { income, expenses, balance };
  }, [transactions]);

  const cards = [
    {
      title: 'Total Income',
      amount: formatCurrency(income),
      icon: <ArrowUpCircle className="h-5 w-5 text-green-500" />,
    },
    {
      title: 'Total Expenses',
      amount: formatCurrency(expenses),
      icon: <ArrowDownCircle className="h-5 w-5 text-red-500" />,
    },
    {
      title: 'Balance',
      amount: formatCurrency(balance),
      icon: <Scale className="h-5 w-5 text-primary" />,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {cards.map(card => (
        <Card key={card.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
            {card.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{card.amount}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
