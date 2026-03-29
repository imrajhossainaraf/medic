import React, { useState } from 'react';
import { Search, Calendar, Download, TrendingUp, DollarSign, ListChecks } from 'lucide-react';
import { sales as initialSales } from '@/data/mockData';
import { formatCurrency, cn } from '@/lib/utils';
import PageHeader from '@/components/shared/PageHeader';
import StatCard from '@/components/shared/StatCard';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from '@/components/ui/table';

const Sales = () => {
  const [sales, setSales] = useState(initialSales);
  const [searchTerm, setSearchTerm] = useState('');

  const totalRevenue = sales.reduce((acc, curr) => acc + curr.revenue, 0);
  const totalProfit = sales.reduce((acc, curr) => acc + curr.profit, 0);
  const totalTransactions = sales.length;

  const filteredSales = sales.filter(s => 
    s.medicine.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Sales History" 
        description="View and manage all your medicine sales transactions."
        btnText="New Sale"
        onBtnClick={() => alert('Add Sale Dialog')}
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Total Revenue" value={formatCurrency(totalRevenue)} icon={DollarSign} color="blue" />
        <StatCard title="Total Profit" value={formatCurrency(totalProfit)} icon={TrendingUp} color="green" />
        <StatCard title="Total Transactions" value={totalTransactions} icon={ListChecks} color="amber" />
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <div className="p-4 border-b bg-muted/30 flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search by medicine or customer..." 
                className="pl-9 bg-background"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2 bg-background">
                <Calendar size={16} />
                Date Filter
              </Button>
              <Button variant="outline" size="sm" className="gap-2 bg-background">
                <Download size={16} />
                Export CSV
              </Button>
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableHead className="w-12">#</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Medicine</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead className="text-right">Qty</TableHead>
                <TableHead className="text-right">Unit Price</TableHead>
                <TableHead className="text-right">Revenue</TableHead>
                <TableHead className="text-right">Profit</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSales.map((sale, index) => (
                <TableRow key={sale.id}>
                  <TableCell className="text-muted-foreground font-mono text-xs">{index + 1}</TableCell>
                  <TableCell className="text-muted-foreground">{sale.date}</TableCell>
                  <TableCell className="font-medium text-foreground">{sale.medicine}</TableCell>
                  <TableCell className="text-muted-foreground">{sale.customer}</TableCell>
                  <TableCell className="text-right">{sale.qty}</TableCell>
                  <TableCell className="text-right">{formatCurrency(sale.unitPrice)}</TableCell>
                  <TableCell className="text-right font-bold text-primary">{formatCurrency(sale.revenue)}</TableCell>
                  <TableCell className={cn(
                    "text-right font-semibold",
                    sale.profit >= 0 ? "text-emerald-600" : "text-destructive"
                  )}>
                    {formatCurrency(sale.profit)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Sales;
