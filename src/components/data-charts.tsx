'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bar, BarChart, CartesianGrid, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { categories } from '@/lib/data';
import type { Transaction } from '@/lib/types';
import { format, startOfMonth } from 'date-fns';

interface DataChartsProps {
  transactions: Transaction[];
}

const categoryMap = new Map(categories.map(c => [c.value, c]));

export function DataCharts({ transactions }: DataChartsProps) {
  const { pieData, lineData } = useMemo(() => {
    const expenseTransactions = transactions.filter(tx => tx.type === 'expense');

    const pieDataMap = expenseTransactions.reduce((acc, tx) => {
      const category = categoryMap.get(tx.category)?.label || 'Other';
      acc[category] = (acc[category] || 0) + tx.amount;
      return acc;
    }, {} as Record<string, number>);
    const pieData = Object.entries(pieDataMap).map(([name, value]) => ({ name, value }));
    
    const lineDataMap = transactions.reduce((acc, tx) => {
      const month = format(startOfMonth(tx.date), 'MMM yyyy');
      if (!acc[month]) {
        acc[month] = { month, income: 0, expenses: 0 };
      }
      if (tx.type === 'income') {
        acc[month].income += tx.amount;
      } else {
        acc[month].expenses += tx.amount;
      }
      return acc;
    }, {} as Record<string, { month: string; income: number; expenses: number }>);
    
    const lineData = Object.values(lineDataMap).sort((a, b) => new Date(a.month).getTime() - new Date(b.month).getTime());

    return { pieData, lineData };
  }, [transactions]);
  
  const chartConfig = {
    income: { label: 'Income', color: 'hsl(var(--chart-1))' },
    expenses: { label: 'Expenses', color: 'hsl(var(--chart-2))' },
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Spending Analysis</CardTitle>
        <CardDescription>Visualize your income and spending patterns.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <Tabs defaultValue="trends" className="flex-1 flex flex-col">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="breakdown">Breakdown</TabsTrigger>
          </TabsList>
          <TabsContent value="trends" className="flex-1">
            {lineData.length > 0 ? (
                <ChartContainer config={chartConfig} className="w-full h-[250px] md:h-[350px]">
                  <LineChart accessibilityLayer data={lineData} margin={{ top: 20, right: 20, left: 0, bottom: 5, }}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis tickFormatter={(value) => `₱${Number(value) / 1000}k`} />
                    <ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
                    <Line dataKey="income" type="monotone" stroke="var(--color-income)" strokeWidth={2} dot={false} />
                    <Line dataKey="expenses" type="monotone" stroke="var(--color-expenses)" strokeWidth={2} dot={false} />
                  </LineChart>
                </ChartContainer>
            ) : <NoDataPlaceholder />}
          </TabsContent>
          <TabsContent value="breakdown" className="flex-1">
            {pieData.length > 0 ? (
                <ChartContainer config={{}} className="w-full h-[250px] md:h-[350px]">
                  <PieChart>
                    <ChartTooltip content={<ChartTooltipContent nameKey="value" hideLabel />} />
                    <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius="80%" fill="hsl(var(--chart-1))" labelLine={false} label={({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
                        const RADIAN = Math.PI / 180;
                        const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
                        const x = cx + radius * Math.cos(-midAngle * RADIAN);
                        const y = cy + radius * Math.sin(-midAngle * RADIAN);
                        return (percent as number) > 0.05 ? (<text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central">
                                {`${(percent * 100).toFixed(0)}%`}
                            </text>) : null;
                    }} />
                  </PieChart>
                </ChartContainer>
            ) : <NoDataPlaceholder />}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

function NoDataPlaceholder() {
    return (
        <div className="flex h-full items-center justify-center p-8 text-center text-muted-foreground">
            <p>Not enough data to display charts. <br /> Add some transactions to get started.</p>
        </div>
    )
}
