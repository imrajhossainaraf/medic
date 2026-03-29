import React from 'react';
import { AlertTriangle, ShoppingCart, ArrowRight } from 'lucide-react';
import { medicines } from '@/data/mockData';
import PageHeader from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const Alerts = () => {
  const lowStockMedicines = medicines.filter(m => m.stock <= m.minStock);

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Inventory Alerts" 
        description="Medicines that are running low and need restocking."
      />

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-center gap-4 text-amber-800">
        <div className="bg-amber-100 p-2 rounded-md">
          <AlertTriangle className="text-amber-600 h-5 w-5" />
        </div>
        <div>
          <p className="font-semibold">{lowStockMedicines.length} items need attention</p>
          <p className="text-sm">These medicines have reached or fallen below their minimum stock threshold.</p>
        </div>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableHead>Medicine Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Current Stock</TableHead>
                <TableHead className="text-right">Min Threshold</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lowStockMedicines.map((med) => (
                <TableRow key={med.id}>
                  <TableCell>
                    <div className="font-medium text-foreground">{med.name}</div>
                    <div className="text-xs text-muted-foreground">{med.brand}</div>
                  </TableCell>
                  <TableCell>
                    <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-muted text-muted-foreground border">
                      {med.category}
                    </span>
                  </TableCell>
                  <TableCell className="text-right font-bold">
                    <span className={med.stock === 0 ? "text-destructive" : "text-amber-600"}>
                      {med.stock}
                    </span>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground font-medium">{med.minStock}</TableCell>
                  <TableCell>
                    {med.stock === 0 ? (
                      <Badge variant="destructive">Out of Stock</Badge>
                    ) : (
                      <Badge variant="secondary" className="bg-amber-100 text-amber-800 hover:bg-amber-100">Low Stock</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline" className="gap-2">
                      <ShoppingCart size={14} />
                      Restock
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {lowStockMedicines.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                    Excellent! All medicines are well-stocked.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Alerts;
