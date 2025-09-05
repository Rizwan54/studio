
"use client";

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
import { popularCombos, salesData, calendarSales } from '@/lib/data';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, LabelList } from 'recharts';
import type { ChartConfig } from '@/components/ui/chart';
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';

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
  return (
    <div className="flex flex-col gap-8 py-8">
      <div>
        <h1 className="font-headline text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Here's a snapshot of your cafe's performance.
        </p>
      </div>

     <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-9 space-y-8">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                    Total Revenue
                    </CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">$45,231.89</div>
                    <p className="text-xs text-muted-foreground">
                    +20.1% from last month
                    </p>
                </CardContent>
                </Card>
                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                    <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">+2350</div>
                    <p className="text-xs text-muted-foreground">
                    +180.1% from last month
                    </p>
                </CardContent>
                </Card>
                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">New Customers</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">+573</div>
                    <p className="text-xs text-muted-foreground">+201 from last month</p>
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
            
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Weekly Sales Report</CardTitle>
                    <CardDescription>
                    A visual summary of sales over the past week.
                    </CardDescription>
                </CardHeader>
                <CardContent className="pl-2">
                    <ChartContainer config={chartConfig} className="h-[350px] w-full">
                    <BarChart
                        accessibilityLayer
                        data={salesData}
                        margin={{ top: 20, left: 10, right: 10, bottom: 10 }}
                    >
                        <CartesianGrid vertical={false} />
                        <XAxis
                        dataKey="name"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        tickFormatter={(value) => value.slice(0, 3)}
                        />
                        <YAxis
                        tickLine={false}
                        axisLine={false}
                        tickMargin={10}
                        tickFormatter={(value) => `$${value / 1000}k`}
                        />
                        <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent indicator="dot" />}
                        />
                        <Bar dataKey="sales" fill="var(--color-sales)" radius={[8, 8, 0, 0]}>
                            <LabelList 
                                dataKey="sales" 
                                position="top" 
                                offset={10} 
                                formatter={(value: number) => `$${value.toLocaleString()}`}
                                className="fill-foreground font-medium text-xs"
                            />
                        </Bar>
                    </BarChart>
                    </ChartContainer>
                </CardContent>
            </Card>

            <div>
                <h2 className="font-headline text-2xl font-bold">Popular Combos</h2>
                <p className="text-muted-foreground">
                    Boost sales with these AI-powered recommendations.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {popularCombos.map((combo) => (
                <Card key={combo.name} className="overflow-hidden group">
                    <div className="relative h-48 w-full">
                        <Image
                            src={combo.image}
                            alt={combo.name}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            data-ai-hint={combo.aiHint}
                        />
                    </div>
                    <CardHeader>
                    <CardTitle className="font-headline text-xl">{combo.name}</CardTitle>
                    <CardDescription>{combo.items.join(' + ')}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex justify-between items-center">
                            <p className="text-2xl font-bold text-primary">${combo.price.toFixed(2)}</p>
                            <Button>Add to Order</Button>
                        </div>
                    </CardContent>
                </Card>
                ))}
            </div>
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
                    <Separator />
                    <Button className="w-full" variant="outline">
                        <Zap className="mr-2 h-4 w-4" /> Suggest Promotion
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
