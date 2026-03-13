import { useState, useCallback, useEffect } from "react";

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
  email: string;
  nrc: string;
  nif: string;
  logo: string; // base64 data URL
}

// Categories
export const CATEGORIES = [
  "Tous", "Phones", "Laptops", "USB Drives", "Power Banks",
  "Chargeurs", "Coques", "Montres", "Accessoires", "Supports", "Écouteurs"
] as const;

// Generate ID
export const genId = () => Math.random().toString(36).slice(2, 10);

// Generate barcode (EAN-13 format)
export function generateBarcode(): string {
  const prefix = "200"; // Internal use prefix
  let code = prefix;
  for (let i = 0; i < 9; i++) code += Math.floor(Math.random() * 10);
  // Calculate check digit
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += parseInt(code[i]) * (i % 2 === 0 ? 1 : 3);
  }
  const check = (10 - (sum % 10)) % 10;
  return code + check;
}

// LocalStorage persistence
const STORAGE_KEY = "mobile_shop_data";

interface StoreData {
  products: Product[];
  sales: Sale[];
  spareParts: SparePart[];
  repairs: Repair[];
  flashServices: FlashService[];
  returns: ReturnRecord[];
  shopInfo: ShopInfo;
}

function loadFromStorage(): StoreData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {
    products: [],
    sales: [],
    spareParts: [],
    repairs: [],
    flashServices: [],
    returns: [],
    shopInfo: { name: "", address: "", phone: "", email: "", nrc: "", nif: "", logo: "" },
  };
}

function saveToStorage(data: StoreData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

// Initialize from localStorage
const initial = loadFromStorage();
let globalProducts: Product[] = initial.products;
let globalSales: Sale[] = initial.sales;
let globalSpareParts: SparePart[] = initial.spareParts;
let globalRepairs: Repair[] = initial.repairs;
let globalFlashServices: FlashService[] = initial.flashServices;
let globalReturns: ReturnRecord[] = initial.returns;
let globalShopInfo: ShopInfo = initial.shopInfo;
let listeners: (() => void)[] = [];

function persist() {
  saveToStorage({
    products: globalProducts,
    sales: globalSales,
    spareParts: globalSpareParts,
    repairs: globalRepairs,
    flashServices: globalFlashServices,
    returns: globalReturns,
    shopInfo: globalShopInfo,
  });
}

function notify() {
  persist();
  listeners.forEach(l => l());
}

export function useStore() {
  const [, setTick] = useState(0);
  const rerender = useCallback(() => setTick(t => t + 1), []);

  useEffect(() => {
    listeners.push(rerender);
    return () => { listeners = listeners.filter(l => l !== rerender); };
  }, [rerender]);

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
    updateSparePart: (sp: SparePart) => { globalSpareParts = globalSpareParts.map(x => x.id === sp.id ? sp : x); notify(); },
    deleteSparePart: (id: string) => { globalSpareParts = globalSpareParts.filter(x => x.id !== id); notify(); },
    addRepair: (r: Repair) => { globalRepairs = [...globalRepairs, r]; notify(); },
    updateRepair: (r: Repair) => { globalRepairs = globalRepairs.map(x => x.id === r.id ? r : x); notify(); },
    addFlashService: (f: FlashService) => { globalFlashServices = [...globalFlashServices, f]; notify(); },
    updateFlashService: (f: FlashService) => { globalFlashServices = globalFlashServices.map(x => x.id === f.id ? f : x); notify(); },
    addReturn: (r: ReturnRecord) => { globalReturns = [...globalReturns, r]; notify(); },
    updateShopInfo: (info: ShopInfo) => { globalShopInfo = { ...info }; notify(); },

    restockProduct: (id: string, qty: number) => {
      globalProducts = globalProducts.map(p => p.id === id ? { ...p, stock: p.stock + qty } : p);
      notify();
    },

    bulkImport: (data: {
      products?: Product[];
      spareParts?: SparePart[];
      repairs?: Repair[];
      flashServices?: FlashService[];
      returns?: ReturnRecord[];
    }) => {
      if (data.products?.length) globalProducts = [...globalProducts, ...data.products];
      if (data.spareParts?.length) globalSpareParts = [...globalSpareParts, ...data.spareParts];
      if (data.repairs?.length) globalRepairs = [...globalRepairs, ...data.repairs];
      if (data.flashServices?.length) globalFlashServices = [...globalFlashServices, ...data.flashServices];
      if (data.returns?.length) globalReturns = [...globalReturns, ...data.returns];
      notify();
    },
  };
}

export function isFirstLaunch(): boolean {
  return !localStorage.getItem(STORAGE_KEY);
}

export function markSetupDone() {
  if (!localStorage.getItem(STORAGE_KEY)) {
    // Save empty initial data to mark as setup complete
    saveToStorage({
      products: [], sales: [], spareParts: [], repairs: [],
      flashServices: [], returns: [],
      shopInfo: { name: "", address: "", phone: "", email: "", nrc: "", nif: "", logo: "" },
    });
  }
}
