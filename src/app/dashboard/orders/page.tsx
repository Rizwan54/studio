"use client";

import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { activeOrders, orderHistory, Order } from '@/lib/data';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Eye } from 'lucide-react';
import { format } from 'date-fns';

const statusColors: { [key in Order['status']]: string } = {
  Pending: 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30',
  Preparing: 'bg-blue-500/20 text-blue-700 border-blue-500/30',
  Ready: 'bg-green-500/20 text-green-700 border-green-500/30',
  Completed: 'bg-gray-500/20 text-gray-700 border-gray-500/30',
  Cancelled: 'bg-red-500/20 text-red-700 border-red-500/30',
};

const OrderDetailsModal = ({ order }: { order: Order }) => (
  <Dialog>
    <DialogTrigger asChild>
      <Button variant="ghost" size="icon">
        <Eye className="h-4 w-4" />
      </Button>
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Order Details</DialogTitle>
      </DialogHeader>
      <div>
        <div className="mb-4">
          <p><strong>Order ID:</strong> {order.id}</p>
          <p><strong>Customer:</strong> {order.customerName}</p>
          <p><strong>Date:</strong> {format(new Date(order.date), 'MMMM dd, yyyy')}</p>
          <p><strong>Total:</strong> ${order.total.toFixed(2)}</p>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item</TableHead>
              <TableHead className="text-right">Quantity</TableHead>
              <TableHead className="text-right">Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {order.items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.name}</TableCell>
                <TableCell className="text-right">{item.quantity}</TableCell>
                <TableCell className="text-right">${item.price.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </DialogContent>
  </Dialog>
);


const OrderTable = ({ orders, isHistory = false }: { orders: Order[], isHistory?: boolean }) => (
  <CardContent>
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Order ID</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Total</TableHead>
          <TableHead>Status</TableHead>
          <TableHead><span className="sr-only">Details</span></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableCell className="font-medium">{order.id}</TableCell>
            <TableCell>{format(new Date(order.date), 'dd/MM/yyyy')}</TableCell>
            <TableCell>${order.total.toFixed(2)}</TableCell>
            <TableCell>
              {isHistory ? (
                <Badge variant="outline" className={cn(statusColors[order.status])}>
                  {order.status}
                </Badge>
              ) : (
                 <Select defaultValue={order.status}>
                    <SelectTrigger className={cn("w-32 border-0 focus:ring-0", statusColors[order.status])}>
                      <SelectValue/>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Preparing">Preparing</SelectItem>
                      <SelectItem value="Ready">Ready</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
              )}
            </TableCell>
             <TableCell>
              <OrderDetailsModal order={order} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </CardContent>
);

export default function OrdersPage() {
  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="font-headline text-3xl font-bold">Order Tracking</h1>
        <p className="text-muted-foreground">
          Monitor current orders and review past transactions.
        </p>
      </div>
      <Tabs defaultValue="active">
        <TabsList>
          <TabsTrigger value="active">Active Orders</TabsTrigger>
          <TabsTrigger value="history">Order History</TabsTrigger>
        </TabsList>
        <TabsContent value="active">
          <Card>
            <CardHeader>
              <CardTitle>Active Orders</CardTitle>
              <CardDescription>
                Orders that are currently in progress.
              </CardDescription>
            </CardHeader>
            <OrderTable orders={activeOrders} />
          </Card>
        </TabsContent>
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Order History</CardTitle>
              <CardDescription>
                A log of all completed and past orders.
              </CardDescription>
            </CardHeader>
            <OrderTable orders={orderHistory} isHistory />
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
