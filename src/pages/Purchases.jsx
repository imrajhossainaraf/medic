import React, { useState } from 'react';
import { Search, Calendar, Download, MoreVertical } from 'lucide-react';
import { purchases as initialPurchases } from '@/data/mockData';
import { formatCurrency } from '@/lib/utils';
import PageHeader from '@/components/shared/PageHeader';
import StatCard from '@/components/shared/StatCard';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from '@/components/ui/table';

const Purchases = () => {
  const [purchases, setPurchases] = useState(initialPurchases);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPurchases = purchases.filter(p => 
    p.medicine.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.invoice.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalSpentThisMonth = purchases
    .filter(p => new Date(p.date).getMonth() === new Date().getMonth())
    .reduce((acc, curr) => acc + curr.total, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex-1">
          <PageHeader 
            title="Purchase Records" 
            description="Track your medicine stock acquisitions."
            btnText="New Purchase"
            onBtnClick={() => alert('Add Purchase Dialog')}
          />
        </div>
        <div className="w-full md:w-80 mb-8">
          <StatCard 
            title="Total Spent This Month" 
            value={formatCurrency(totalSpentThisMonth)} 
            icon={Calendar} 
            color="blue"
          />
        </div>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <div className="p-4 border-b bg-muted/30 flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search by medicine, supplier or invoice..." 
                className="pl-9 bg-background"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2 bg-background">
                <Calendar size={16} />
                Date Range
              </Button>
              <Button variant="outline" size="sm" className="gap-2 bg-background">
                <Download size={16} />
                Export
              </Button>
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableHead className="w-12">#</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Medicine</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead className="text-right">Qty</TableHead>
                <TableHead className="text-right">Unit Price</TableHead>
                <TableHead className="text-right">Total Cost</TableHead>
                <TableHead>Invoice #</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPurchases.map((purchase, index) => (
                <TableRow key={purchase.id}>
                  <TableCell className="text-muted-foreground font-mono text-xs">{index + 1}</TableCell>
                  <TableCell className="text-muted-foreground whitespace-nowrap">{purchase.date}</TableCell>
                  <TableCell className="font-medium text-foreground">{purchase.medicine}</TableCell>
                  <TableCell className="text-muted-foreground">{purchase.supplier}</TableCell>
                  <TableCell className="text-right">{purchase.qty}</TableCell>
                  <TableCell className="text-right">{formatCurrency(purchase.unitPrice)}</TableCell>
                  <TableCell className="text-right font-bold text-foreground">{formatCurrency(purchase.total)}</TableCell>
                  <TableCell>
                    <span className="text-xs font-mono bg-muted text-muted-foreground px-2 py-0.5 rounded border">
                      {purchase.invoice}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical size={16} />
                    </Button>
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

export default Purchases;
