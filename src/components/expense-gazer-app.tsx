'use client';

import { useState, useMemo } from 'react';
import { DateRange } from 'react-day-picker';
import { initialTransactions, categories } from '@/lib/data';
import type { Transaction } from '@/lib/types';
import { SummaryCards } from '@/components/summary-cards';
import { TransactionTable } from '@/components/transaction-table';
import { TransactionModal } from '@/components/transaction-modal';
import { DataCharts } from '@/components/data-charts';
import { AITips } from '@/components/ai-tips';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarIcon, Filter, Search } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';

export function ExpenseGazerApp() {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState<DateRange | undefined>();
  const { toast } = useToast();

  const handleAddTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction = { ...transaction, id: crypto.randomUUID() };
    setTransactions(prev => [newTransaction, ...prev].sort((a, b) => b.date.getTime() - a.date.getTime()));
    toast({
        title: "Transaction Added",
        description: `${transaction.description} for ₱${transaction.amount} has been added.`,
      });
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(tx => tx.id !== id));
    toast({
        title: "Transaction Deleted",
        variant: "destructive",
      });
  };

  const handleUpdateTransaction = (updatedTx: Transaction) => {
    setTransactions(prev =>
      prev.map(tx => (tx.id === updatedTx.id ? updatedTx : tx))
      .sort((a, b) => b.date.getTime() - a.date.getTime())
    );
     toast({
        title: "Transaction Updated",
        description: `${updatedTx.description} has been updated.`,
      });
  };

  const filteredTransactions = useMemo(() => {
    return transactions.filter(tx => {
      const searchTermLower = searchTerm.toLowerCase();
      const searchMatch = tx.description.toLowerCase().includes(searchTermLower) ||
                          format(tx.date, 'PPP').toLowerCase().includes(searchTermLower);

      const categoryMatch = categoryFilter === 'all' || tx.category === categoryFilter;

      const dateMatch = !dateFilter || (
        (!dateFilter.from || tx.date >= dateFilter.from) &&
        (!dateFilter.to || tx.date <= dateFilter.to)
      );

      return searchMatch && categoryMatch && dateMatch;
    });
  }, [transactions, searchTerm, categoryFilter, dateFilter]);

  const totalIncome = useMemo(() => filteredTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0), [filteredTransactions]);

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
          <div className="mr-4 flex">
            <a className="mr-6 flex items-center space-x-2" href="/">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-6 w-6"><rect width="256" height="256" fill="none"></rect><path d="M168,64h40a8,8,0,0,1,8,8V200a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V72a8,8,0,0,1,8-8H88" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"></path><path d="M88,64V48a40,40,0,0,1,80,0V64" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"></path><circle cx="128" cy="136" r="32" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"></circle><line x1="128" y1="168" x2="128" y2="208" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"></line></svg>
              <span className="font-bold font-headline">Expense Gazer</span>
            </a>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <div className="container py-8">
          <SummaryCards transactions={filteredTransactions} />

          <Card className="mt-8">
            <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <CardTitle className="font-headline text-2xl flex-shrink-0">Transactions</CardTitle>
                    <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto items-start sm:items-center flex-wrap sm:justify-end">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search by name or date..."
                                className="pl-10 w-full sm:w-48"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                            <SelectTrigger className="w-full sm:w-auto">
                                <Filter className="h-4 w-4 mr-2 text-muted-foreground"/>
                                <SelectValue placeholder="Filter by category" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Categories</SelectItem>
                                {categories.map(cat => <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                  variant={"outline"}
                                  className={cn(
                                    "w-full sm:w-auto justify-start text-left font-normal",
                                    !dateFilter && "text-muted-foreground"
                                  )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {dateFilter?.from ? (
                                        dateFilter.to ? (
                                            <>
                                                {format(dateFilter.from, "LLL dd, y")} -{" "}
                                                {format(dateFilter.to, "LLL dd, y")}
                                            </>
                                        ) : (
                                            format(dateFilter.from, "LLL dd, y")
                                        )
                                    ) : (
                                        <span>Pick a date range</span>
                                    )}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                    initialFocus
                                    mode="range"
                                    defaultMonth={dateFilter?.from}
                                    selected={dateFilter}
                                    onSelect={setDateFilter}
                                    numberOfMonths={2}
                                />
                                <div className="p-2 border-t">
                                    <Button size="sm" variant="ghost" className="w-full justify-center" onClick={() => setDateFilter(undefined)}>Clear</Button>
                                </div>
                            </PopoverContent>
                        </Popover>
                        <TransactionModal onSave={handleAddTransaction} />
                    </div>
                </div>
            </CardHeader>
            <CardContent>
              <TransactionTable 
                transactions={filteredTransactions} 
                onDelete={handleDeleteTransaction}
                onUpdate={handleUpdateTransaction}
              />
            </CardContent>
          </Card>

          <div className="grid gap-8 mt-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <DataCharts transactions={filteredTransactions} />
            </div>
            <AITips transactions={filteredTransactions} totalIncome={totalIncome} />
          </div>
        </div>
      </main>
      <footer className="py-6 md:px-8 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
            <p className="text-balance text-center text-sm leading-loose text-muted-foreground md:text-left">
                Built by an expert AI engineer.
            </p>
        </div>
      </footer>
    </div>
  );
}
