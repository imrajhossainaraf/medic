import React, { useState, useMemo } from 'react';
import { Search, Filter, Edit, Trash2, Download } from 'lucide-react';
import { medicines as initialMedicines, categories, units } from '@/data/mockData';
import { formatCurrency } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import PageHeader from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from '@/components/ui/label';

const medicineSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  category: z.string().min(1, "Please select a category"),
  brand: z.string().min(2, "Brand must be at least 2 characters"),
  unit: z.string().min(1, "Please select a unit"),
  buyPrice: z.coerce.number().positive("Must be positive"),
  sellPrice: z.coerce.number().positive("Must be positive"),
  stock: z.coerce.number().int().min(0, "Cannot be negative"),
  minStock: z.coerce.number().int().min(0, "Cannot be negative"),
  expiry: z.string().min(1, "Expiry date is required"),
  description: z.string().optional(),
});

const Medicines = () => {
  const [medicines, setMedicines] = useState(initialMedicines);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const { toast } = useToast();

  const filteredMedicines = useMemo(() => {
    return medicines.filter((med) => {
      const matchesSearch = med.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           med.brand.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || med.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [medicines, searchTerm, categoryFilter]);

  const getStatusBadge = (stock, minStock) => {
    if (stock <= 0) return <Badge variant="destructive">Out of Stock</Badge>;
    if (stock <= minStock) return <Badge variant="secondary" className="bg-amber-100 text-amber-800 hover:bg-amber-100">Low Stock</Badge>;
    return <Badge variant="secondary" className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">In Stock</Badge>;
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this medicine?')) {
      const med = medicines.find(m => m.id === id);
      setMedicines(medicines.filter(m => m.id !== id));
      toast({
        title: "Medicine deleted",
        description: `${med.name} has been removed from inventory.`,
        variant: "destructive",
      });
    }
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(medicineSchema),
    defaultValues: {
      category: 'Painkiller',
      unit: 'Tablet',
      stock: 0,
      minStock: 50,
    }
  });

  const onSubmit = (data) => {
    const newMed = {
      ...data,
      id: medicines.length + 1,
    };
    setMedicines([newMed, ...medicines]);
    setIsDialogOpen(false);
    reset();
    toast({
      title: "Success",
      description: `${data.name} has been added to inventory.`,
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Medicine Inventory" 
        description="Manage your pharmacy stock and medicine details."
        btnText="Add Medicine"
        onBtnClick={() => setIsDialogOpen(true)}
      />

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New Medicine</DialogTitle>
            <DialogDescription>
              Enter the details of the new medicine to add to your inventory.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Medicine Name</Label>
                <Input id="name" {...register("name")} placeholder="e.g. Napa" />
                {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="brand">Brand/Manufacturer</Label>
                <Input id="brand" {...register("brand")} placeholder="e.g. Beximco" />
                {errors.brand && <p className="text-xs text-destructive">{errors.brand.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <select 
                  id="category" 
                  {...register("category")}
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="unit">Unit</Label>
                <select 
                  id="unit" 
                  {...register("unit")}
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  {units.map(unit => (
                    <option key={unit} value={unit}>{unit}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="buyPrice">Purchase Price (৳)</Label>
                <Input id="buyPrice" type="number" step="0.01" {...register("buyPrice")} />
                {errors.buyPrice && <p className="text-xs text-destructive">{errors.buyPrice.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="sellPrice">Selling Price (৳)</Label>
                <Input id="sellPrice" type="number" step="0.01" {...register("sellPrice")} />
                {errors.sellPrice && <p className="text-xs text-destructive">{errors.sellPrice.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="stock">Initial Stock</Label>
                <Input id="stock" type="number" {...register("stock")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="minStock">Min Stock Alert</Label>
                <Input id="minStock" type="number" {...register("minStock")} />
              </div>
              <div className="space-y-2 col-span-2">
                <Label htmlFor="expiry">Expiry Date</Label>
                <Input id="expiry" type="date" {...register("expiry")} />
                {errors.expiry && <p className="text-xs text-destructive">{errors.expiry.message}</p>}
              </div>
            </div>
            
            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" className="w-full sm:w-auto">
                Add Medicine
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Card className="border-none shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <div className="p-4 border-b bg-muted/30 flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search by name or brand..." 
                className="pl-9 bg-background"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="flex items-center gap-2 bg-background border rounded-md px-3 py-1.5 shadow-sm">
                <Filter size={16} className="text-muted-foreground" />
                <select 
                  className="text-sm outline-none bg-transparent"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                >
                  <option value="All">All Categories</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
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
                <TableHead>Medicine Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Brand</TableHead>
                <TableHead className="text-right">Buy Price</TableHead>
                <TableHead className="text-right">Sell Price</TableHead>
                <TableHead className="text-center">Stock</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    {Array.from({ length: 9 }).map((_, j) => (
                      <TableCell key={j}>
                        <div className="h-4 w-full bg-muted animate-pulse rounded" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : filteredMedicines.map((med, index) => (
                <TableRow key={med.id}>
                  <TableCell className="text-muted-foreground font-mono text-xs">{index + 1}</TableCell>
                  <TableCell>
                    <div className="font-medium text-foreground">{med.name}</div>
                    <div className="text-xs text-muted-foreground">{med.unit}</div>
                  </TableCell>
                  <TableCell>
                    <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-muted text-muted-foreground border">
                      {med.category}
                    </span>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{med.brand}</TableCell>
                  <TableCell className="text-right font-medium">{formatCurrency(med.buyPrice)}</TableCell>
                  <TableCell className="text-right font-semibold text-primary">{formatCurrency(med.sellPrice)}</TableCell>
                  <TableCell className="text-center font-bold">{med.stock}</TableCell>
                  <TableCell>{getStatusBadge(med.stock, med.minStock)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-primary hover:bg-primary/10">
                        <Edit size={16} />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-destructive hover:bg-destructive/10"
                        onClick={() => handleDelete(med.id)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {filteredMedicines.length === 0 && (
                <TableRow>
                  <TableCell colSpan={9} className="h-32 text-center text-muted-foreground">
                    No medicines found matching your filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          
          <div className="p-4 border-t bg-muted/30 flex items-center justify-between text-sm text-muted-foreground">
            <div>Showing {filteredMedicines.length} medicines</div>
            <div className="flex gap-1">
              <Button variant="outline" size="sm" disabled className="bg-background">Previous</Button>
              <Button variant="outline" size="sm" disabled className="bg-background">Next</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Medicines;
