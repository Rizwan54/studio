"use client";

import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Logo from '@/components/logo';
import { OrderItem } from '@/lib/data';

type OrderData = {
  id: string;
  items: (OrderItem & { quantity: number })[];
  total: number;
  date: string;
};

export default function ReportPage() {
  const [order, setOrder] = useState<OrderData | null>(null);

  useEffect(() => {
    const storedOrder = localStorage.getItem('latestOrder');
    if (storedOrder) {
      try {
        const parsedOrder = JSON.parse(storedOrder);
        setOrder(parsedOrder);
      } catch (error) {
        console.error("Failed to parse order data from localStorage", error);
        setOrder(null);
      }
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  if (!order) {
    return (
      <div className="flex items-center justify-center h-full py-8">
        <div className="text-center">
            <h1 className="font-headline text-3xl font-bold">No Recent Order Found</h1>
            <p className="text-muted-foreground">
            Go to the "Take Order" page to create a new order.
            </p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8 max-w-2xl mx-auto">
       <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #print-section, #print-section * {
            visibility: visible;
          }
          #print-section {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          .no-print {
            display: none;
          }
        }
      `}</style>
      <div className="flex items-center justify-between mb-8 no-print">
        <div>
          <h1 className="font-headline text-3xl font-bold">Invoice</h1>
          <p className="text-muted-foreground">
            Details for order #{order.id}
          </p>
        </div>
        <Button onClick={handlePrint}>Print Invoice</Button>
      </div>
      <Card id="print-section" className="print:shadow-none print:border-none">
        <CardHeader>
          <div className="flex justify-between items-start">
            <Logo />
            <div className="text-right">
              <CardTitle className="mb-1">Invoice</CardTitle>
              <p className="text-sm text-muted-foreground">Order #{order.id}</p>
              <p className="text-sm text-muted-foreground">Date: {format(new Date(order.date), 'PPP')}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead className="text-center">Quantity</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {order.items.map(item => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell className="text-center">{item.quantity}</TableCell>
                  <TableCell className="text-right">${item.price.toFixed(2)}</TableCell>
                  <TableCell className="text-right">${(item.price * item.quantity).toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Separator className="my-4" />
          <div className="flex justify-end">
            <div className="grid gap-2 text-right">
                <div className="flex items-center justify-between gap-8">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">${order.total.toFixed(2)}</span>
                </div>
                 <div className="flex items-center justify-between gap-8">
                    <span className="text-muted-foreground">Taxes</span>
                    <span className="font-medium">$0.00</span>
                </div>
                 <div className="flex items-center justify-between gap-8 font-bold text-lg">
                    <span>Total</span>
                    <span>${order.total.toFixed(2)}</span>
                </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="justify-center text-xs text-muted-foreground">
          <p>Thank you for your business!</p>
        </CardFooter>
      </Card>
    </div>
  );
}
