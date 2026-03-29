import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import { Calendar, Download, TrendingUp, DollarSign, ListChecks, FileText, ShoppingCart } from 'lucide-react';
import { 
  sales, medicines, purchases, getMonthlyChartData, getCategoryData 
} from '@/data/mockData';
import { formatCurrency } from '@/lib/utils';
import PageHeader from '@/components/shared/PageHeader';
import StatCard from '@/components/shared/StatCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from '@/components/ui/table';

const COLORS = ['#0f172a', '#334155', '#64748b', '#94a3b8', '#cbd5e1', '#e2e8f0'];

const Reports = () => {
  const monthlyData = getMonthlyChartData();
  const categoryData = getCategoryData();

  const totalRevenue = sales.reduce((acc, curr) => acc + curr.revenue, 0);
  const totalCost = sales.reduce((acc, curr) => {
    const med = medicines.find(m => m.name === curr.medicine);
    return acc + (med ? med.buyPrice * curr.qty : 0);
  }, 0);
  const netProfit = totalRevenue - totalCost;

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Business Reports" 
        description="Comprehensive analysis of your pharmacy performance."
        btnText="Export PDF"
        onBtnClick={() => alert('Exporting PDF...')}
        icon={FileText}
      />

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard title="Total Revenue" value={formatCurrency(totalRevenue)} icon={DollarSign} color="blue" />
        <StatCard title="Total Cost" value={formatCurrency(totalCost)} icon={ShoppingCart} color="amber" />
        <StatCard title="Net Profit" value={formatCurrency(netProfit)} icon={TrendingUp} color="green" />
        <StatCard title="Transactions" value={sales.length} icon={ListChecks} color="blue" />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Sales by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 w-full min-h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                  <Legend verticalAlign="bottom" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Profit Analysis (Last 6 Months)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 w-full min-h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                  <YAxis tickFormatter={(value) => `৳${value}`} axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                  <Bar dataKey="revenue" fill="hsl(var(--primary))" name="Profit" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Detailed Performance Table</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30">
                <TableHead>Medicine</TableHead>
                <TableHead className="text-right">Qty Sold</TableHead>
                <TableHead className="text-right">Revenue</TableHead>
                <TableHead className="text-right">Cost</TableHead>
                <TableHead className="text-right">Profit</TableHead>
                <TableHead className="text-right">Margin</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {medicines.map((med) => {
                const medSales = sales.filter(s => s.medicine === med.name);
                if (medSales.length === 0) return null;
                
                const qty = medSales.reduce((acc, curr) => acc + curr.qty, 0);
                const revenue = medSales.reduce((acc, curr) => acc + curr.revenue, 0);
                const cost = qty * med.buyPrice;
                const profit = revenue - cost;
                const margin = ((profit / revenue) * 100).toFixed(1);

                return (
                  <TableRow key={med.id}>
                    <TableCell className="font-medium text-foreground">{med.name}</TableCell>
                    <TableCell className="text-right text-muted-foreground">{qty}</TableCell>
                    <TableCell className="text-right font-semibold">{formatCurrency(revenue)}</TableCell>
                    <TableCell className="text-right text-muted-foreground">{formatCurrency(cost)}</TableCell>
                    <TableCell className="text-right font-bold text-emerald-600">{formatCurrency(profit)}</TableCell>
                    <TableCell className="text-right">
                      <span className="text-xs font-bold bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded-md">
                        {margin}%
                      </span>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Reports;
