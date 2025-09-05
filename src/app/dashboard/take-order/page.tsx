
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MinusCircle, PlusCircle, X } from 'lucide-react';
import { allMenuItems, MenuItem as MenuItemType } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

type OrderItem = MenuItemType & { quantity: number };
type OrderType = 'Online' | 'Shop';

export default function TakeOrderPage() {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [orderType, setOrderType] = useState<OrderType>('Shop');
  const router = useRouter();
  const { toast } = useToast();

  const categories = [...new Set(allMenuItems.map(item => item.category))];

  const addToOrder = (item: MenuItemType) => {
    setOrderItems(prevItems => {
      const existingItem = prevItems.find(i => i.id === item.id);
      if (existingItem) {
        return prevItems.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prevItems, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      setOrderItems(prevItems => prevItems.filter(i => i.id !== itemId));
    } else {
      setOrderItems(prevItems =>
        prevItems.map(i =>
          i.id === itemId ? { ...i, quantity: newQuantity } : i
        )
      );
    }
  };

  const orderTotal = orderItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const clearOrder = () => {
    setOrderItems([]);
  };

  const placeOrder = () => {
    if (orderItems.length === 0) return;

    const orderData = {
      items: orderItems,
      total: orderTotal,
      date: new Date().toISOString(),
      id: `ORD-${Date.now()}`,
      type: orderType,
      // In a real app, customer name would be dynamic
      customerName: `${orderType} Customer`, 
    };
    
    // In a real app, you'd send this to a server.
    // For this demo, we'll store it in localStorage to be picked up by the report page.
    localStorage.setItem('latestOrder', JSON.stringify(orderData));
     // We also set it as the invoice to be viewed immediately after redirect.
    localStorage.setItem('invoiceOrder', JSON.stringify(orderData));

    toast({
      title: "Order Placed",
      description: `A new ${orderType.toLowerCase()} order has been successfully submitted.`,
    });

    router.push('/dashboard/orders');
    
    clearOrder();
  };

  return (
    <div className="py-8 h-[calc(100vh-theme(spacing.20))]">
      <div className="h-full grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 h-full flex flex-col">
          <div className="mb-8">
             <h1 className="font-headline text-3xl font-bold">Take an Order</h1>
            <p className="text-muted-foreground">
              Select items from the menu to build the customer's order.
            </p>
          </div>
          <Tabs defaultValue={categories[0]} className="flex-grow flex flex-col">
            <TabsList className="mb-4">
              {categories.map(category => (
                <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
              ))}
            </TabsList>
            <ScrollArea className="flex-grow pr-4">
              {categories.map(category => (
                <TabsContent key={category} value={category} className="mt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {allMenuItems.filter(item => item.category === category).map(item => (
                       <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-card border cursor-pointer hover:bg-secondary/50 transition-colors" onClick={() => addToOrder(item)}>
                          <div>
                            <p className="font-semibold text-sm">{item.name}</p>
                            <p className="text-xs text-muted-foreground">${item.price.toFixed(2)}</p>
                          </div>
                          <Button size="icon" variant="ghost" className="h-8 w-8">
                            <PlusCircle className="h-5 w-5 text-primary" />
                          </Button>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </ScrollArea>
          </Tabs>
        </div>

        <Card className="h-full flex flex-col">
          <CardHeader>
            <CardTitle>Current Order</CardTitle>
            <CardDescription>Items added to the current transaction.</CardDescription>
          </CardHeader>
          <Separator />
          <ScrollArea className="flex-grow">
             <CardContent className="p-4">
              {orderItems.length === 0 ? (
                <div className="text-center text-muted-foreground py-10">
                  <p>No items in order yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orderItems.map(item => (
                    <div key={item.id} className="flex items-center gap-4 text-sm">
                      <div className="flex-grow">
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-xs text-muted-foreground">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                         <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                          <MinusCircle className="h-4 w-4" />
                        </Button>
                        <span className="font-bold w-4 text-center">{item.quantity}</span>
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                          <PlusCircle className="h-4 w-4" />
                        </Button>
                      </div>
                       <p className="font-bold w-14 text-right">${(item.price * item.quantity).toFixed(2)}</p>
                       <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => updateQuantity(item.id, 0)}>
                          <X className="h-4 w-4" />
                        </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </ScrollArea>
           <Separator />
          <CardFooter className="p-4 flex flex-col gap-4">
            <div className="w-full grid gap-2">
                <Label htmlFor="order-type">Order Type</Label>
                 <Select value={orderType} onValueChange={(value: OrderType) => setOrderType(value)}>
                    <SelectTrigger id="order-type">
                        <SelectValue placeholder="Select order type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Shop">Shop Order</SelectItem>
                        <SelectItem value="Online">Online Order</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <div className="w-full flex justify-between items-center font-bold text-lg">
                <span>Total</span>
                <span>${orderTotal.toFixed(2)}</span>
            </div>
             <div className="w-full grid grid-cols-2 gap-2">
                <Button variant="outline" onClick={clearOrder} disabled={orderItems.length === 0}>Clear</Button>
                <Button onClick={placeOrder} disabled={orderItems.length === 0}>Place Order</Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
