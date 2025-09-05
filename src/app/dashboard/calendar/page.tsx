"use client";

import { useState } from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, DollarSign, TrendingUp, TrendingDown, ShoppingCart, Award } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { calendarSales } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function CalendarPage() {
  const [date, setDate] = useState<Date | undefined>(new Date('2024-07-15'));

  const selectedDateStr = date ? format(date, 'yyyy-MM-dd') : '';
  const salesInfo = calendarSales[selectedDateStr];

  return (
    <div className="py-8">
      <h1 className="font-headline text-3xl font-bold">Business Calendar</h1>
      <p className="text-muted-foreground mb-8">
        View sales trends and business performance on specific dates.
      </p>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardContent className="p-0">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="p-0 w-full"
              classNames={{
                root: "w-full border-0",
                month: "w-full",
                table: "w-full",
                head_row: "w-full",
                row: "w-full",
              }}
              modifiers={{
                highlighted: Object.keys(calendarSales).map(d => new Date(d)),
              }}
              modifiersClassNames={{
                highlighted: 'bg-primary/20 text-primary-foreground rounded-full',
              }}
            />
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="font-headline">
              {date ? format(date, 'MMMM dd, yyyy') : 'Select a date'}
            </CardTitle>
            <CardDescription>Daily Performance Summary</CardDescription>
          </CardHeader>
          <CardContent>
            {salesInfo ? (
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-primary/10 text-primary p-3 rounded-md">
                    <DollarSign className="h-6 w-6" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-muted-foreground">Total Sales</p>
                    <p className="text-xl font-bold">${salesInfo.sales.toFixed(2)}</p>
                  </div>
                </div>
                <div className="flex items-start">
                   <div className={cn('p-3 rounded-md', salesInfo.trend >= 0 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600')}>
                    {salesInfo.trend >= 0 ? (
                      <TrendingUp className="h-6 w-6" />
                    ) : (
                      <TrendingDown className="h-6 w-6" />
                    )}
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-muted-foreground">Sales Trend</p>
                    <p className={cn(
                      'text-xl font-bold',
                      salesInfo.trend >= 0 ? 'text-green-600' : 'text-red-600'
                    )}>
                      {salesInfo.trend > 0 && '+'}{salesInfo.trend.toFixed(1)}%
                    </p>
                  </div>
                </div>
                 <div className="flex items-start">
                  <div className="bg-secondary text-secondary-foreground p-3 rounded-md">
                    <ShoppingCart className="h-6 w-6" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-muted-foreground">Total Orders</p>
                    <p className="text-xl font-bold">{salesInfo.orders}</p>
                  </div>
                </div>
                <div className="flex items-start">
                   <div className="bg-accent/20 text-accent p-3 rounded-md">
                    <Award className="h-6 w-6" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-muted-foreground">Top Item</p>
                    <p className="text-xl font-bold">{salesInfo.topItem}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-10">
                <CalendarIcon className="mx-auto h-12 w-12" />
                <p className="mt-4">No sales data for this day.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
