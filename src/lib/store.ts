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

export interface ShopInfo {
  name: string;
  address: string;
  phone: string;
  nrc: string;
  nif: string;
}

// Categories
export const CATEGORIES = [
  "Tous", "Phones", "Laptops", "USB Drives", "Power Banks",
  "Chargeurs", "Coques", "Montres", "Accessoires", "Supports", "Écouteurs"
] as const;

// Generate ID
export const genId = () => Math.random().toString(36).slice(2, 10);

// Simple global store using a hook pattern
let globalProducts: Product[] = [];
let globalSales: Sale[] = [];
let globalSpareParts: SparePart[] = [];
let globalRepairs: Repair[] = [];
let globalFlashServices: FlashService[] = [];
let globalReturns: ReturnRecord[] = [];
let globalShopInfo: ShopInfo = { name: "", address: "", phone: "", nrc: "", nif: "" };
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
    shopInfo: globalShopInfo,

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
    updateShopInfo: (info: ShopInfo) => { globalShopInfo = { ...info }; notify(); },

    restockProduct: (id: string, qty: number) => {
      globalProducts = globalProducts.map(p => p.id === id ? { ...p, stock: p.stock + qty } : p);
      notify();
    },
  };
}
