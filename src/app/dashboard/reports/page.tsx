
"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Logo from '@/components/logo';
import { Order } from '@/lib/data';
import { ArrowLeft, Printer } from 'lucide-react';


export default function ReportPage() {
  const [order, setOrder] = useState<Order | null>(null);
  const router = useRouter();
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
        const invoiceOrderJson = localStorage.getItem('invoiceOrder');
        if (invoiceOrderJson) {
            try {
                const invoiceOrder = JSON.parse(invoiceOrderJson);
                setOrder(invoiceOrder);
                // We don't remove it, so it persists on refresh until another order is viewed
            } catch (error) {
                console.error("Failed to parse invoice order:", error);
                router.push('/dashboard/orders');
            }
        } else {
             // If no order is found, redirect back to the main orders list.
            router.push('/dashboard/orders');
        }
    }
  }, [router]);

  if (!order) {
    // You can show a loading spinner here
    return <div className="flex items-center justify-center h-full">Loading invoice...</div>;
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="py-8">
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
            height: 100%;
            border: none;
            box-shadow: none;
            background: white;
            padding: 2rem;
          }
          .no-print {
            display: none;
          }
        }
      `}</style>
      <div className="flex items-center justify-between mb-8 no-print">
        <div>
          <Button variant="outline" onClick={() => router.push('/dashboard/orders')}>
            <ArrowLeft className="mr-2" /> Back to Orders
          </Button>
        </div>
        <Button onClick={handlePrint}><Printer className="mr-2" />Print Invoice</Button>
      </div>
      <Card id="print-section" className="print:shadow-none print:border-none">
        <CardHeader>
          <div className="flex justify-between items-start">
            <Logo />
            <div className="text-right">
              <CardTitle className="mb-1 text-3xl font-bold">Invoice</CardTitle>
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
                  <TableCell className="text-right">₹{item.price.toFixed(2)}</TableCell>
                  <TableCell className="text-right">₹{(item.price * item.quantity).toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Separator className="my-4" />
          <div className="flex justify-end">
            <div className="grid gap-2 text-right w-[250px]">
                <div className="flex items-center justify-between gap-4">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">₹{order.total.toFixed(2)}</span>
                </div>
                 <div className="flex items-center justify-between gap-4">
                    <span className="text-muted-foreground">Taxes</span>
                    <span className="font-medium">₹0.00</span>
                </div>
                 <div className="flex items-center justify-between gap-4 font-bold text-lg">
                    <span>Total</span>
                    <span>₹{order.total.toFixed(2)}</span>
                </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="justify-center text-xs text-muted-foreground pt-6">
          <p>Thank you for your business!</p>
        </CardFooter>
      </Card>
    </div>
  );
}
