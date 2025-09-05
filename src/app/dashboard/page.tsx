
"use client";

import { useState, useMemo } from 'react';
import { DollarSign, ShoppingCart, Users, TrendingUp, Utensils, Zap } from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { weeklySales, monthlySales, yearlySales, calendarSales, dailySalesByMonth } from '@/lib/data';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, LabelList, Tooltip } from 'recharts';
import type { ChartConfig } from '@/components/ui/chart';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const chartConfig = {
  sales: {
    label: 'Sales',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

const today = new Date();
const todayFormatted = today.toISOString().split('T')[0] as keyof typeof calendarSales;
const todaysData = calendarSales['2024-07-22'] ?? { sales: 1890.50, trend: 20.1, orders: 235, topItem: 'Pad Thai Noodles' };


export default function Dashboard() {
  const salesDataByYearMonth = useMemo(() => {
    const data: { [year: string]: { [month: string]: any[] } } = {};
    Object.keys(dailySalesByMonth).forEach(key => {
      const [month, year] = key.split(' ');
      if (!data[year]) {
        data[year] = {};
      }
      data[year][month] = dailySalesByMonth[key];
    });
    return data;
  }, []);

  const availableYears = Object.keys(salesDataByYearMonth);
  const [selectedYear, setSelectedYear] = useState<string>(availableYears[0] || '');
  
  const availableMonths = selectedYear ? Object.keys(salesDataByYearMonth[selectedYear]) : [];
  const [selectedMonth, setSelectedMonth] = useState<string>(availableMonths[0] || '');

  // Effect to reset month when year changes
  useState(() => {
    const newAvailableMonths = selectedYear ? Object.keys(salesDataByYearMonth[selectedYear]) : [];
    if (!newAvailableMonths.includes(selectedMonth)) {
      setSelectedMonth(newAvailableMonths[0] || '');
    }
  });


  const currentData = useMemo(() => {
    if (selectedYear && selectedMonth) {
      return salesDataByYearMonth[selectedYear][selectedMonth];
    }
    return [];
  }, [selectedYear, selectedMonth, salesDataByYearMonth]);


  const getLabelFormatter = (value: number) => {
     if (value > 1000) {
        return `$${(value / 1000).toFixed(1)}k`;
     }
     return `$${value}`;
  }


  return (
    <div className="flex flex-col gap-8 py-8">
      <div>
        <h1 className="font-headline text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Here's a snapshot of your cafe's performance.
        </p>
      </div>

       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Online Orders</CardTitle>
              <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
              <div className="text-2xl font-bold">+1250</div>
              <p className="text-xs text-muted-foreground">
              +12.1% from last month
              </p>
          </CardContent>
          </Card>
          <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Shop Orders</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
              <div className="text-2xl font-bold">+2350</div>
              <p className="text-xs text-muted-foreground">+180.1% from last month</p>
          </CardContent>
          </Card>
          <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Order Value</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
              <div className="text-2xl font-bold">$19.25</div>
              <p className="text-xs text-muted-foreground">+5.2% from last month</p>
          </CardContent>
          </Card>
      </div>
      
     <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-9">
            <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle className="font-headline">Sales Report</CardTitle>
                        <CardDescription>
                            Daily sales for {selectedMonth} {selectedYear}.
                        </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Select value={selectedYear} onValueChange={(year) => {
                          setSelectedYear(year);
                          const newMonths = Object.keys(salesDataByYearMonth[year]);
                          setSelectedMonth(newMonths[0]);
                      }}>
                          <SelectTrigger className="w-[120px]">
                              <SelectValue placeholder="Select year" />
                          </SelectTrigger>
                          <SelectContent>
                              {availableYears.map(year => (
                                  <SelectItem key={year} value={year}>{year}</SelectItem>
                              ))}
                          </SelectContent>
                      </Select>
                      <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                          <SelectTrigger className="w-[150px]">
                              <SelectValue placeholder="Select month" />
                          </SelectTrigger>
                          <SelectContent>
                              {availableMonths.map(month => (
                                  <SelectItem key={month} value={month}>{month}</SelectItem>
                              ))}
                          </SelectContent>
                      </Select>
                    </div>
                </CardHeader>
                <CardContent className="pl-2">
                    <ChartContainer config={chartConfig} className="h-[350px] w-full">
                    <BarChart
                        accessibilityLayer
                        data={currentData}
                        margin={{ top: 20, left: 10, right: 10, bottom: 10 }}
                    >
                        <CartesianGrid vertical={false} />
                        <XAxis
                          dataKey="day"
                          tickLine={false}
                          tickMargin={10}
                          axisLine={false}
                          tickFormatter={(value) => value.toString()}
                        />
                        <YAxis
                          tickLine={false}
                          axisLine={false}
                          tickMargin={10}
                          tickFormatter={(value) => `$${value / 1000}k`}
                        />
                        <Tooltip
                          cursor={false}
                          content={<ChartTooltipContent indicator="dot" />}
                        />
                        <Bar dataKey="sales" fill="var(--color-sales)" radius={[8, 8, 0, 0]}>
                            <LabelList 
                                dataKey="sales" 
                                position="top" 
                                offset={10} 
                                formatter={getLabelFormatter}
                                className="fill-foreground font-medium text-xs"
                            />
                        </Bar>
                    </BarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>

        <div className="lg:col-span-3">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Today's Highlights</CardTitle>
                    <CardDescription>A summary of today's performance.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-secondary rounded-md">
                                <DollarSign className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Today's Sales</p>
                                <p className="font-bold text-xl">${todaysData.sales.toFixed(2)}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-secondary rounded-md">
                                <TrendingUp className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Sales Trend</p>
                                <p className={`font-bold text-xl ${todaysData.trend >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                    {todaysData.trend >= 0 ? '+' : ''}{todaysData.trend.toFixed(1)}%
                                </p>
                            </div>
                        </div>
                         <div className="flex items-center gap-4">
                            <div className="p-2 bg-secondary rounded-md">
                                <ShoppingCart className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Total Orders</p>
                                <p className="font-bold text-xl">{todaysData.orders}</p>
                            </div>
                        </div>
                    </div>
                    <Separator />
                    <div className="space-y-4">
                        <h4 className="font-semibold text-sm">Top Seller Today</h4>
                        <div className="flex items-center gap-4">
                           <div className="p-2 bg-secondary rounded-md">
                                <Utensils className="h-5 w-5 text-accent" />
                            </div>
                            <div>
                                <p className="font-medium">{todaysData.topItem}</p>
                                <p className="text-xs text-muted-foreground">Most popular item</p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
