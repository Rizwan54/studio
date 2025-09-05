"use client";

import { useState } from 'react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Logo from '@/components/logo';
import { Order, orderHistory } from '@/lib/data';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { FileText } from 'lucide-react';

const InvoiceView = ({ order }: { order: Order | null }) => {
  if (!order) {
    return (
      <div className="flex h-full items-center justify-center rounded-lg bg-muted/30">
        <div className="text-center">
            <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
            <h2 className="mt-4 text-xl font-semibold">Select an Order</h2>
            <p className="text-muted-foreground">Choose an order from the list to see the invoice.</p>
        </div>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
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
            border: none;
            box-shadow: none;
          }
          .no-print {
            display: none;
          }
        }
      `}</style>
      <div className="flex items-center justify-between mb-4 no-print">
        <div>
          <h2 className="font-headline text-2xl font-bold">Invoice #{order.id}</h2>
          <p className="text-muted-foreground">
            Details for order placed on {format(new Date(order.date), 'PPP')}
          </p>
        </div>
        <Button onClick={handlePrint}>Print Invoice</Button>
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
                  <TableCell className="text-right">${item.price.toFixed(2)}</TableCell>
                  <TableCell className="text-right">${(item.price * item.quantity).toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Separator className="my-4" />
          <div className="flex justify-end">
            <div className="grid gap-2 text-right w-[250px]">
                <div className="flex items-center justify-between gap-4">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">${order.total.toFixed(2)}</span>
                </div>
                 <div className="flex items-center justify-between gap-4">
                    <span className="text-muted-foreground">Taxes</span>
                    <span className="font-medium">$0.00</span>
                </div>
                 <div className="flex items-center justify-between gap-4 font-bold text-lg">
                    <span>Total</span>
                    <span>${order.total.toFixed(2)}</span>
                </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="justify-center text-xs text-muted-foreground pt-6">
          <p>Thank you for your business!</p>
        </CardFooter>
      </Card>
    </>
  );
}


export default function ReportPage() {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  return (
    <div className="grid grid-cols-12 gap-8 py-8 h-[calc(100vh-theme(spacing.20))]">
      <div className="col-span-12 lg:col-span-3 h-full flex flex-col">
          <div className="mb-8">
            <h1 className="font-headline text-3xl font-bold">Invoices</h1>
            <p className="text-muted-foreground">
              Select an order to view the invoice.
            </p>
          </div>
          <Card className="flex-grow flex flex-col">
            <CardHeader>
                <CardTitle>Order History</CardTitle>
                <CardDescription>A list of all past transactions.</CardDescription>
            </CardHeader>
            <Separator />
            <ScrollArea className="flex-grow">
                <CardContent className="p-0">
                    <div className="flex flex-col">
                        {orderHistory.map(order => (
                            <button 
                                key={order.id} 
                                onClick={() => setSelectedOrder(order)}
                                className={cn(
                                    "text-left p-4 border-b hover:bg-secondary/50 transition-colors w-full",
                                    selectedOrder?.id === order.id && "bg-secondary"
                                )}
                            >
                                <p className="font-semibold">{order.id}</p>
                                <p className="text-sm text-muted-foreground">{format(new Date(order.date), 'PPP')}</p>
                                <p className="text-sm font-bold mt-1">${order.total.toFixed(2)}</p>
                            </button>
                        ))}
                    </div>
                </CardContent>
            </ScrollArea>
          </Card>
      </div>
      <div className="col-span-12 lg:col-span-9 h-full">
         <InvoiceView order={selectedOrder} />
      </div>
    </div>
  );
}
