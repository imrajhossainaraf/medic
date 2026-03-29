import { subMonths, format, startOfMonth, endOfMonth, eachDayOfInterval, subDays } from 'date-fns';

export const categories = ['Antibiotic', 'Painkiller', 'Vitamin', 'Antacid', 'Antihistamine', 'Supplement'];
export const units = ['Tablet', 'Capsule', 'Syrup', 'Injection', 'Ointment'];

export const medicines = [
  { id: 1, name: 'Napa', category: 'Painkiller', brand: 'Beximco', unit: 'Tablet', buyPrice: 1.2, sellPrice: 2.0, stock: 500, minStock: 100, expiry: '2026-12-31', description: 'Paracetamol for pain and fever.' },
  { id: 2, name: 'Seclo 20', category: 'Antacid', brand: 'Square', unit: 'Capsule', buyPrice: 4.5, sellPrice: 6.0, stock: 300, minStock: 50, expiry: '2025-10-15', description: 'Omeprazole for gastric issues.' },
  { id: 3, name: 'Zimax 500', category: 'Antibiotic', brand: 'Square', unit: 'Tablet', buyPrice: 25.0, sellPrice: 35.0, stock: 150, minStock: 30, expiry: '2025-05-20', description: 'Azithromycin for bacterial infections.' },
  { id: 4, name: 'Renova', category: 'Painkiller', brand: 'Incepta', unit: 'Tablet', buyPrice: 2.0, sellPrice: 3.5, stock: 45, minStock: 50, expiry: '2025-08-10', description: 'Ketorolac for severe pain.' },
  { id: 5, name: 'Ace Plus', category: 'Painkiller', brand: 'Square', unit: 'Tablet', buyPrice: 1.5, sellPrice: 2.5, stock: 800, minStock: 200, expiry: '2026-06-30', description: 'Paracetamol and Caffeine.' },
  { id: 6, name: 'Fexo 120', category: 'Antihistamine', brand: 'Square', unit: 'Tablet', buyPrice: 6.0, sellPrice: 8.0, stock: 250, minStock: 50, expiry: '2025-11-12', description: 'Fexofenadine for allergies.' },
  { id: 7, name: 'Entacyd Plus', category: 'Antacid', brand: 'Beximco', unit: 'Syrup', buyPrice: 65.0, sellPrice: 85.0, stock: 80, minStock: 20, expiry: '2025-04-05', description: 'Antacid and Antiflatulent.' },
  { id: 8, name: 'B-50 Forte', category: 'Vitamin', brand: 'Square', unit: 'Tablet', buyPrice: 3.0, sellPrice: 4.5, stock: 120, minStock: 40, expiry: '2026-01-20', description: 'Vitamin B complex.' },
  { id: 9, name: 'Fenadin 120', category: 'Antihistamine', brand: 'Renata', unit: 'Tablet', buyPrice: 5.5, sellPrice: 7.5, stock: 15, minStock: 50, expiry: '2025-09-18', description: 'Fexofenadine for allergies.' },
  { id: 10, name: 'Sergel 20', category: 'Antacid', brand: 'Healthcare', unit: 'Capsule', buyPrice: 5.0, sellPrice: 7.0, stock: 400, minStock: 100, expiry: '2025-12-05', description: 'Esomeprazole for acidity.' },
  { id: 11, name: 'Alatrol', category: 'Antihistamine', brand: 'Square', unit: 'Tablet', buyPrice: 2.5, sellPrice: 4.0, stock: 600, minStock: 150, expiry: '2026-03-14', description: 'Cetirizine for cold and allergy.' },
  { id: 12, name: 'Napa Extend', category: 'Painkiller', brand: 'Beximco', unit: 'Tablet', buyPrice: 1.8, sellPrice: 3.0, stock: 350, minStock: 100, expiry: '2026-07-22', description: 'Extended release paracetamol.' },
  { id: 13, name: 'Monas 10', category: 'Antihistamine', brand: 'Acme', unit: 'Tablet', buyPrice: 12.0, sellPrice: 16.0, stock: 180, minStock: 40, expiry: '2025-06-30', description: 'Montelukast for asthma.' },
  { id: 14, name: 'Maxpro 20', category: 'Antacid', brand: 'Renata', unit: 'Tablet', buyPrice: 5.0, sellPrice: 7.0, stock: 500, minStock: 100, expiry: '2026-02-10', description: 'Esomeprazole.' },
  { id: 15, name: 'Calbo-D', category: 'Supplement', brand: 'Square', unit: 'Tablet', buyPrice: 8.0, sellPrice: 12.0, stock: 220, minStock: 60, expiry: '2025-10-25', description: 'Calcium and Vitamin D3.' },
  { id: 16, name: 'Pantonix 20', category: 'Antacid', brand: 'Incepta', unit: 'Tablet', buyPrice: 5.0, sellPrice: 7.0, stock: 10, minStock: 50, expiry: '2025-07-05', description: 'Pantoprazole.' },
  { id: 17, name: 'Thyrox 50', category: 'Supplement', brand: 'SK+F', unit: 'Tablet', buyPrice: 3.5, sellPrice: 5.0, stock: 90, minStock: 25, expiry: '2026-04-12', description: 'Levothyroxine for thyroid.' },
  { id: 18, name: 'Ecosprin 75', category: 'Painkiller', brand: 'Acme', unit: 'Tablet', buyPrice: 0.8, sellPrice: 1.5, stock: 400, minStock: 100, expiry: '2026-08-30', description: 'Aspirin.' },
  { id: 19, name: 'Ceevit', category: 'Vitamin', brand: 'Square', unit: 'Tablet', buyPrice: 1.2, sellPrice: 2.0, stock: 1000, minStock: 200, expiry: '2027-01-01', description: 'Vitamin C chewable.' },
  { id: 20, name: 'Bextram Gold', category: 'Vitamin', brand: 'Beximco', unit: 'Tablet', buyPrice: 10.0, sellPrice: 15.0, stock: 150, minStock: 40, expiry: '2025-11-20', description: 'Multivitamin and multimineral.' },
];

export const purchases = [
  { id: 1, date: '2025-03-01', medicineId: 1, medicine: 'Napa', supplier: 'Beximco Pharma', qty: 1000, unitPrice: 1.2, total: 1200, invoice: 'INV-001' },
  { id: 2, date: '2025-03-05', medicineId: 2, medicine: 'Seclo 20', supplier: 'Square Pharma', qty: 500, unitPrice: 4.5, total: 2250, invoice: 'INV-002' },
  { id: 3, date: '2025-03-10', medicineId: 3, medicine: 'Zimax 500', supplier: 'Square Pharma', qty: 200, unitPrice: 25.0, total: 5000, invoice: 'INV-003' },
  { id: 4, date: '2025-03-12', medicineId: 10, medicine: 'Sergel 20', supplier: 'Healthcare Pharma', qty: 400, unitPrice: 5.0, total: 2000, invoice: 'INV-004' },
  { id: 5, date: '2025-02-20', medicineId: 14, medicine: 'Maxpro 20', supplier: 'Renata Ltd', qty: 600, unitPrice: 5.0, total: 3000, invoice: 'INV-005' },
  { id: 6, date: '2025-02-15', medicineId: 15, medicine: 'Calbo-D', supplier: 'Square Pharma', qty: 300, unitPrice: 8.0, total: 2400, invoice: 'INV-006' },
  { id: 7, date: '2025-03-20', medicineId: 11, medicine: 'Alatrol', supplier: 'Square Pharma', qty: 1000, unitPrice: 2.5, total: 2500, invoice: 'INV-007' },
  { id: 8, date: '2025-03-22', medicineId: 19, medicine: 'Ceevit', supplier: 'Square Pharma', qty: 2000, unitPrice: 1.2, total: 2400, invoice: 'INV-008' },
  { id: 9, date: '2025-01-10', medicineId: 1, medicine: 'Napa', supplier: 'Beximco Pharma', qty: 500, unitPrice: 1.2, total: 600, invoice: 'INV-009' },
  { id: 10, date: '2025-01-25', medicineId: 5, medicine: 'Ace Plus', supplier: 'Square Pharma', qty: 1000, unitPrice: 1.5, total: 1500, invoice: 'INV-010' },
  { id: 11, date: '2025-03-25', medicineId: 18, medicine: 'Ecosprin 75', supplier: 'Acme Laboratories', qty: 500, unitPrice: 0.8, total: 400, invoice: 'INV-011' },
  { id: 12, date: '2025-03-26', medicineId: 20, medicine: 'Bextram Gold', supplier: 'Beximco Pharma', qty: 200, unitPrice: 10.0, total: 2000, invoice: 'INV-012' },
  { id: 13, date: '2025-03-27', medicineId: 4, medicine: 'Renova', supplier: 'Incepta Pharma', qty: 100, unitPrice: 2.0, total: 200, invoice: 'INV-013' },
  { id: 14, date: '2025-03-28', medicineId: 6, medicine: 'Fexo 120', supplier: 'Square Pharma', qty: 300, unitPrice: 6.0, total: 1800, invoice: 'INV-014' },
  { id: 15, date: '2025-03-29', medicineId: 13, medicine: 'Monas 10', supplier: 'Acme Laboratories', qty: 200, unitPrice: 12.0, total: 2400, invoice: 'INV-015' },
];

export const sales = [
  { id: 1, date: '2025-03-29', medicineId: 1, medicine: 'Napa', customer: 'Walking Customer', qty: 20, unitPrice: 2.0, revenue: 40, profit: 16 },
  { id: 2, date: '2025-03-29', medicineId: 2, medicine: 'Seclo 20', customer: 'Walking Customer', qty: 10, unitPrice: 6.0, revenue: 60, profit: 15 },
  { id: 3, date: '2025-03-28', medicineId: 3, medicine: 'Zimax 500', customer: 'John Doe', qty: 3, unitPrice: 35.0, revenue: 105, profit: 30 },
  { id: 4, date: '2025-03-28', medicineId: 5, medicine: 'Ace Plus', customer: 'Walking Customer', qty: 50, unitPrice: 2.5, revenue: 125, profit: 50 },
  { id: 5, date: '2025-03-27', medicineId: 6, medicine: 'Fexo 120', customer: 'Walking Customer', qty: 30, unitPrice: 8.0, revenue: 240, profit: 60 },
  { id: 6, date: '2025-03-27', medicineId: 11, medicine: 'Alatrol', customer: 'Walking Customer', qty: 100, unitPrice: 4.0, revenue: 400, profit: 150 },
  { id: 7, date: '2025-03-26', medicineId: 10, medicine: 'Sergel 20', customer: 'Mrs. Karim', qty: 14, unitPrice: 7.0, revenue: 98, profit: 28 },
  { id: 8, date: '2025-03-25', medicineId: 1, medicine: 'Napa', customer: 'Walking Customer', qty: 10, unitPrice: 2.0, revenue: 20, profit: 8 },
  { id: 9, date: '2025-03-24', medicineId: 13, medicine: 'Monas 10', customer: 'Mr. Rahim', qty: 30, unitPrice: 16.0, revenue: 480, profit: 120 },
  { id: 10, date: '2025-03-23', medicineId: 19, medicine: 'Ceevit', customer: 'Walking Customer', qty: 100, unitPrice: 2.0, revenue: 200, profit: 80 },
  { id: 11, date: '2025-02-28', medicineId: 15, medicine: 'Calbo-D', customer: 'Walking Customer', qty: 30, unitPrice: 12.0, revenue: 360, profit: 120 },
  { id: 12, date: '2025-02-15', medicineId: 3, medicine: 'Zimax 500', customer: 'Walking Customer', qty: 10, unitPrice: 35.0, revenue: 350, profit: 100 },
  { id: 13, date: '2025-02-10', medicineId: 1, medicine: 'Napa', customer: 'Walking Customer', qty: 100, unitPrice: 2.0, revenue: 200, profit: 80 },
  { id: 14, date: '2025-01-20', medicineId: 14, medicine: 'Maxpro 20', customer: 'Walking Customer', qty: 20, unitPrice: 7.0, revenue: 140, profit: 40 },
  { id: 15, date: '2025-01-05', medicineId: 1, medicine: 'Napa', customer: 'Walking Customer', qty: 50, unitPrice: 2.0, revenue: 100, profit: 40 },
  { id: 16, date: '2025-03-29', medicineId: 20, medicine: 'Bextram Gold', customer: 'Walking Customer', qty: 5, unitPrice: 15.0, revenue: 75, profit: 25 },
  { id: 17, date: '2025-03-28', medicineId: 12, medicine: 'Napa Extend', customer: 'Walking Customer', qty: 20, unitPrice: 3.0, revenue: 60, profit: 24 },
  { id: 18, date: '2025-03-27', medicineId: 7, medicine: 'Entacyd Plus', customer: 'Walking Customer', qty: 2, unitPrice: 85.0, revenue: 170, profit: 40 },
  { id: 19, date: '2025-03-26', medicineId: 18, medicine: 'Ecosprin 75', customer: 'Walking Customer', qty: 50, unitPrice: 1.5, revenue: 75, profit: 35 },
  { id: 20, date: '2025-03-25', medicineId: 17, medicine: 'Thyrox 50', customer: 'Walking Customer', qty: 30, unitPrice: 5.0, revenue: 150, profit: 45 },
];

export const getDashboardStats = () => {
  const totalMedicines = medicines.length;
  const totalStockValue = medicines.reduce((acc, curr) => acc + (curr.stock * curr.buyPrice), 0);
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  const currentMonthSales = sales.filter(s => {
    const d = new Date(s.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });
  
  const totalSalesThisMonth = currentMonthSales.reduce((acc, curr) => acc + curr.revenue, 0);
  const lowStockItems = medicines.filter(m => m.stock <= m.minStock).length;
  
  return {
    totalMedicines,
    totalStockValue,
    totalSalesThisMonth,
    lowStockItems
  };
};

export const getMonthlyChartData = () => {
  const data = [];
  for (let i = 5; i >= 0; i--) {
    const monthDate = subMonths(new Date(), i);
    const monthName = format(monthDate, 'MMM');
    const month = monthDate.getMonth();
    const year = monthDate.getFullYear();
    
    const monthSales = sales.filter(s => {
      const d = new Date(s.date);
      return d.getMonth() === month && d.getFullYear() === year;
    }).reduce((acc, curr) => acc + curr.revenue, 0);
    
    const monthPurchases = purchases.filter(p => {
      const d = new Date(p.date);
      return d.getMonth() === month && d.getFullYear() === year;
    }).reduce((acc, curr) => acc + curr.total, 0);
    
    data.push({
      name: monthName,
      sales: monthSales,
      purchases: monthPurchases,
      revenue: monthSales
    });
  }
  return data;
};

export const getTopMedicines = () => {
  const medicineSales = {};
  sales.forEach(s => {
    medicineSales[s.medicine] = (medicineSales[s.medicine] || 0) + s.qty;
  });
  
  return Object.entries(medicineSales)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);
};

export const getCategoryData = () => {
  const catData = {};
  sales.forEach(s => {
    const med = medicines.find(m => m.name === s.medicine);
    const cat = med ? med.category : 'Unknown';
    catData[cat] = (catData[cat] || 0) + s.revenue;
  });
  
  return Object.entries(catData).map(([name, value]) => ({ name, value }));
};
