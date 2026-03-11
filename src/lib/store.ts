import { useState, useCallback } from "react";

// Types
export interface Product {
  id: string;
  name: string;
  barcode: string;
  brand: string;
  type: string;
  category: string;
  purchasePrice: number;
  salePrice: number;
  wholesalePrice: number;
  stock: number;
  stockThreshold: number;
  commission: number;
  imei1: string;
  imei2: string;
  size: string;
}

export interface SparePart {
  id: string;
  name: string;
  reference: string;
  brand: string;
  supplier: string;
  purchasePrice: number;
  salePrice: number;
  stock: number;
  stockThreshold: number;
  location: string;
  entryDate: string;
  compatibleModels: string;
  notes: string;
}

export interface Repair {
  id: string;
  clientName: string;
  clientPhone: string;
  deviceType: string;
  deviceModel: string;
  imei: string;
  issue: string;
  status: "pending" | "in_progress" | "completed";
  totalCost: number;
  deposit: number;
  remaining: number;
  date: string;
  notes: string;
}

export interface FlashService {
  id: string;
  clientName: string;
  clientPhone: string;
  deviceModel: string;
  imei: string;
  serviceType: string;
  cost: number;
  status: "pending" | "completed";
  date: string;
  notes: string;
}

export interface Sale {
  id: string;
  items: SaleItem[];
  total: number;
  clientName: string;
  date: string;
  time: string;
}

export interface SaleItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  imei: string;
}

export interface ReturnRecord {
  id: string;
  clientName: string;
  clientPhone: string;
  productName: string;
  quantity: number;
  reason: string;
  productCondition: string;
  refundAmount: number;
  refundMethod: string;
  notes: string;
  date: string;
}

// Categories
export const CATEGORIES = [
  "Tous", "Phones", "Laptops", "USB Drives", "Power Banks",
  "Chargeurs", "Coques", "Montres", "Accessoires", "Supports", "Écouteurs"
] as const;

// Generate ID
export const genId = () => Math.random().toString(36).slice(2, 10);

// Demo data
export const DEMO_PRODUCTS: Product[] = [
  {
    id: "p1", name: "iPhone 11", barcode: "5774646168350", brand: "Apple",
    type: "Phone", category: "Phones", purchasePrice: 20000, salePrice: 60000,
    wholesalePrice: 55000, stock: 5, stockThreshold: 2, commission: 0,
    imei1: "359281234567890", imei2: "", size: ""
  },
  {
    id: "p2", name: "Samsung Galaxy A54", barcode: "8806094967852", brand: "Samsung",
    type: "Phone", category: "Phones", purchasePrice: 15000, salePrice: 45000,
    wholesalePrice: 42000, stock: 8, stockThreshold: 3, commission: 0,
    imei1: "353456789012345", imei2: "", size: ""
  },
  {
    id: "p3", name: "Chargeur USB-C 20W", barcode: "1234567890123", brand: "Generic",
    type: "Accessoire", category: "Chargeurs", purchasePrice: 500, salePrice: 1500,
    wholesalePrice: 1200, stock: 25, stockThreshold: 10, commission: 0,
    imei1: "", imei2: "", size: ""
  },
  {
    id: "p4", name: "Coque iPhone 14", barcode: "9876543210987", brand: "Generic",
    type: "Accessoire", category: "Coques", purchasePrice: 200, salePrice: 800,
    wholesalePrice: 600, stock: 30, stockThreshold: 10, commission: 0,
    imei1: "", imei2: "", size: ""
  },
];

export const DEMO_SALES: Sale[] = [
  {
    id: "s1", clientName: "Ahmed", total: 60000, date: "2026-03-11", time: "09:30",
    items: [{ productId: "p1", productName: "iPhone 11", quantity: 1, price: 60000, imei: "359281234567890" }]
  },
  {
    id: "s2", clientName: "Karim", total: 3000, date: "2026-03-11", time: "10:15",
    items: [{ productId: "p3", productName: "Chargeur USB-C 20W", quantity: 2, price: 1500, imei: "" }]
  },
];

// Simple global store using a hook pattern
let globalProducts = [...DEMO_PRODUCTS];
let globalSales = [...DEMO_SALES];
let globalSpareParts: SparePart[] = [];
let globalRepairs: Repair[] = [];
let globalFlashServices: FlashService[] = [];
let globalReturns: ReturnRecord[] = [];
let listeners: (() => void)[] = [];

function notify() {
  listeners.forEach(l => l());
}

export function useStore() {
  const [, setTick] = useState(0);

  const rerender = useCallback(() => setTick(t => t + 1), []);

  useState(() => {
    listeners.push(rerender);
    return () => { listeners = listeners.filter(l => l !== rerender); };
  });

  return {
    products: globalProducts,
    sales: globalSales,
    spareParts: globalSpareParts,
    repairs: globalRepairs,
    flashServices: globalFlashServices,
    returns: globalReturns,

    addProduct: (p: Product) => { globalProducts = [...globalProducts, p]; notify(); },
    updateProduct: (p: Product) => { globalProducts = globalProducts.map(x => x.id === p.id ? p : x); notify(); },
    deleteProduct: (id: string) => { globalProducts = globalProducts.filter(x => x.id !== id); notify(); },

    addSale: (s: Sale) => {
      globalSales = [...globalSales, s];
      s.items.forEach(item => {
        globalProducts = globalProducts.map(p =>
          p.id === item.productId ? { ...p, stock: p.stock - item.quantity } : p
        );
      });
      notify();
    },

    addSparePart: (sp: SparePart) => { globalSpareParts = [...globalSpareParts, sp]; notify(); },
    addRepair: (r: Repair) => { globalRepairs = [...globalRepairs, r]; notify(); },
    updateRepair: (r: Repair) => { globalRepairs = globalRepairs.map(x => x.id === r.id ? r : x); notify(); },
    addFlashService: (f: FlashService) => { globalFlashServices = [...globalFlashServices, f]; notify(); },
    addReturn: (r: ReturnRecord) => { globalReturns = [...globalReturns, r]; notify(); },

    restockProduct: (id: string, qty: number) => {
      globalProducts = globalProducts.map(p => p.id === id ? { ...p, stock: p.stock + qty } : p);
      notify();
    },
  };
}
