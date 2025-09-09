'use client';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Trash2, Edit } from 'lucide-react';
import type { Transaction } from '@/lib/types';
import { categories } from '@/lib/data';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { TransactionModal } from './transaction-modal';


interface TransactionTableProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
  onUpdate: (transaction: Transaction) => void;
}

const categoryMap = new Map(categories.map(c => [c.value, c]));

export function TransactionTable({ transactions, onDelete, onUpdate }: TransactionTableProps) {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-md border-2 border-dashed border-muted-foreground/30 bg-muted/20 p-12 text-center">
        <div className="text-lg font-medium text-muted-foreground">No transactions found.</div>
        <div className="text-sm text-muted-foreground">Try adjusting your filters or adding a new transaction.</div>
      </div>
    )
  }

  return (
    <div className="w-full overflow-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Description</TableHead>
            <TableHead>Category</TableHead>
            <TableHead className="hidden md:table-cell">Date</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead><span className="sr-only">Actions</span></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map(tx => {
            const category = categoryMap.get(tx.category);
            const CategoryIcon = category?.icon;

            return (
              <TableRow key={tx.id}>
                <TableCell className="font-medium">{tx.description}</TableCell>
                <TableCell>
                  {category && (
                    <Badge variant="outline" className="flex items-center w-fit">
                      {CategoryIcon && <CategoryIcon className={cn("mr-2 h-4 w-4", category.color)} />}
                      {category.label}
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="hidden md:table-cell">{format(tx.date, 'MMM d, yyyy')}</TableCell>
                <TableCell className={cn(
                  'text-right font-semibold',
                  tx.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                )}>
                  {tx.type === 'income' ? '+' : '-'}
                  {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(tx.amount)}
                </TableCell>
                <TableCell>
                  <div className="flex justify-end">
                    <TransactionModal 
                      transactionToEdit={tx} 
                      onSave={(updatedTx) => onUpdate({ ...updatedTx, id: tx.id })}
                    >
                      <Button variant="ghost" size="icon" className="w-8 h-8 lg:hidden">
                        <Edit className="h-4 w-4"/>
                        <span className="sr-only">Edit</span>
                      </Button>
                    </TransactionModal>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="w-8 h-8 hidden lg:flex">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                         <TransactionModal 
                           transactionToEdit={tx} 
                           onSave={(updatedTx) => onUpdate({ ...updatedTx, id: tx.id })}
                         >
                          <button className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 w-full">
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </button>
                        </TransactionModal>
                        <DropdownMenuItem onClick={() => onDelete(tx.id)} className="text-red-500 focus:text-red-500">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <Button onClick={() => onDelete(tx.id)} variant="ghost" size="icon" className="w-8 h-8 lg:hidden text-red-500">
                      <Trash2 className="h-4 w-4"/>
                      <span className="sr-only">Delete</span>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
