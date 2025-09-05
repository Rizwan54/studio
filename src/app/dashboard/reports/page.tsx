"use client";

import { useState } from 'react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Logo from '@/components/logo';
import { Order, orderHistory } from '@/lib/data';
import { cn } from '@/lib/utils';
import { FileText, Search, Calendar as CalendarIcon, Printer } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';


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
      <div className="flex items-center justify-between mb-4 no-print">
        <div>
          <h2 className="font-headline text-2xl font-bold">Invoice #{order.id}</h2>
          <p className="text-muted-foreground">
            Details for order placed on {format(new Date(order.date), 'PPP')}
          </p>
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
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(() => {
    if (typeof window !== 'undefined') {
        const latestOrderJson = localStorage.getItem('latestOrder');
        if (latestOrderJson) {
            try {
                const latestOrder = JSON.parse(latestOrderJson);
                // Clear it after reading to not show it again on page refresh
                localStorage.removeItem('latestOrder'); 
                return latestOrder;
            } catch (error) {
                console.error("Failed to parse latest order:", error);
                return null;
            }
        }
    }
    return null;
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredOrders = orderHistory.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDate = selectedDate 
      ? format(new Date(order.date), 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd')
      : true;
    return matchesSearch && matchesDate;
  });

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };


  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-8 h-[calc(100vh-theme(spacing.20))]">
      <div className="md:col-span-5 lg:col-span-4 h-full flex flex-col">
          <div className="mb-8">
            <h1 className="font-headline text-3xl font-bold">Invoices</h1>
            <p className="text-muted-foreground">
              Find and view order invoices.
            </p>
          </div>
          <Card className="flex-grow flex flex-col">
            <CardHeader>
                <div className="flex flex-col sm:flex-row gap-2">
                    <div className="relative flex-grow">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="Search by Order ID..." 
                            className="pl-8"
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                        />
                    </div>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full sm:w-[240px] justify-start text-left font-normal",
                            !selectedDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {selectedDate ? format(selectedDate, "PPP") : <span>Filter by date</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={(date) => {
                            setSelectedDate(date);
                            setCurrentPage(1);
                          }}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                </div>
            </CardHeader>
            <CardContent className="flex-grow p-0">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Order</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {paginatedOrders.map(order => (
                             <TableRow 
                                key={order.id} 
                                onClick={() => setSelectedOrder(order)}
                                className={cn(
                                    "cursor-pointer",
                                    selectedOrder?.id === order.id && "bg-secondary"
                                )}
                            >
                                <TableCell>
                                    <div className="font-medium">{order.id}</div>
                                    <div className="text-sm text-muted-foreground">{format(new Date(order.date), 'PPP')}</div>
                                </TableCell>
                                <TableCell className="text-right font-medium">${order.total.toFixed(2)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
            {totalPages > 1 && (
                <CardFooter className="p-4 border-t">
                    <Pagination>
                        <PaginationContent>
                            <PaginationItem>
                            <PaginationPrevious
                                href="#"
                                onClick={(e) => {
                                e.preventDefault();
                                handlePageChange(currentPage - 1);
                                }}
                                className={currentPage === 1 ? 'pointer-events-none text-muted-foreground' : ''}
                            />
                            </PaginationItem>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                            (page) => (
                                <PaginationItem key={page}>
                                <PaginationLink
                                    href="#"
                                    onClick={(e) => {
                                    e.preventDefault();
                                    handlePageChange(page);
                                    }}
                                    isActive={currentPage === page}
                                >
                                    {page}
                                </PaginationLink>
                                </PaginationItem>
                            )
                            )}
                            <PaginationItem>
                            <PaginationNext
                                href="#"
                                onClick={(e) => {
                                e.preventDefault();
                                handlePageChange(currentPage + 1);
                                }}
                                className={currentPage === totalPages ? 'pointer-events-none text-muted-foreground' : ''}
                            />
                            </PaginationItem>
                        </PaginationContent>
                    </Pagination>
              </CardFooter>
            )}
          </Card>
      </div>
      <div className="md:col-span-7 lg:col-span-8 h-full">
         <InvoiceView order={selectedOrder} />
      </div>
    </div>
  );
}
