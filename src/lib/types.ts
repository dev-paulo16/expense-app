import type { LucideIcon } from 'lucide-react';

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  description: string;
  amount: number;
  date: Date;
  category: string;
}

export interface Category {
  value: string;
  label: string;
  icon: LucideIcon;
  color: string;
}
