import type { Transaction, Category } from '@/lib/types';
import {
  House,
  Car,
  UtensilsCrossed,
  ShoppingBag,
  HeartPulse,
  Film,
  GraduationCap,
  Plane,
  Gift,
  Landmark,
  DollarSign,
} from 'lucide-react';

export const categories: Category[] = [
  { value: 'salary', label: 'Salary', icon: Landmark, color: 'text-chart-1' },
  { value: 'rent', label: 'Rent', icon: House, color: 'text-chart-2' },
  { value: 'transport', label: 'Transport', icon: Car, color: 'text-chart-3' },
  { value: 'food', label: 'Food', icon: UtensilsCrossed, color: 'text-chart-4' },
  { value: 'groceries', label: 'Groceries', icon: ShoppingBag, color: 'text-chart-5' },
  { value: 'healthcare', label: 'Healthcare', icon: HeartPulse, color: 'text-chart-1' },
  { value: 'entertainment', label: 'Entertainment', icon: Film, color: 'text-chart-2' },
  { value: 'education', label: 'Education', icon: GraduationCap, color: 'text-chart-3' },
  { value: 'travel', label: 'Travel', icon: Plane, color: 'text-chart-4' },
  { value: 'gifts', label: 'Gifts', icon: Gift, color: 'text-chart-5' },
  { value: 'other', label: 'Other', icon: DollarSign, color: 'text-muted-foreground' },
];

export const incomeCategories = categories.filter(c => c.value === 'salary' || c.value === 'other');
export const expenseCategories = categories.filter(c => c.value !== 'salary');


export const initialTransactions: Transaction[] = [
  {
    id: '1',
    type: 'income',
    description: 'Monthly Salary',
    amount: 5000,
    date: new Date('2024-07-01T09:00:00'),
    category: 'salary',
  },
  {
    id: '2',
    type: 'expense',
    description: 'Apartment Rent',
    amount: 1500,
    date: new Date('2024-07-02T12:00:00'),
    category: 'rent',
  },
  {
    id: '3',
    type: 'expense',
    description: 'Weekly Groceries',
    amount: 120.5,
    date: new Date('2024-07-03T17:30:00'),
    category: 'groceries',
  },
  {
    id: '4',
    type: 'expense',
    description: 'Dinner with friends',
    amount: 85,
    date: new Date('2024-07-05T20:00:00'),
    category: 'food',
  },
  {
    id: '5',
    type: 'expense',
    description: 'Gasoline for car',
    amount: 50,
    date: new Date('2024-07-06T08:15:00'),
    category: 'transport',
  },
  {
    id: '6',
    type: 'expense',
    description: 'Movie tickets for "Dune 2"',
    amount: 30,
    date: new Date('2024-07-08T19:45:00'),
    category: 'entertainment',
  },
  {
    id: '7',
    type: 'income',
    description: 'Freelance Project',
    amount: 750,
    date: new Date('2024-07-10T14:00:00'),
    category: 'other',
  },
  {
    id: '8',
    type: 'expense',
    description: 'New running shoes',
    amount: 150,
    date: new Date('2024-07-12T11:00:00'),
    category: 'groceries',
  },
  {
    id: '9',
    type: 'expense',
    description: 'Doctor visit co-pay',
    amount: 25,
    date: new Date('2024-07-15T10:30:00'),
    category: 'healthcare',
  },
  {
    id: '10',
    type: 'expense',
    description: 'Monthly Internet Bill',
    amount: 60,
    date: new Date('2024-07-18T09:00:00'),
    category: 'rent'
  },
  {
    id: '11',
    type: 'expense',
    description: 'Lunch at work',
    amount: 15.75,
    date: new Date('2024-07-19T12:30:00'),
    category: 'food'
  }
];
