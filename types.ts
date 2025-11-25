export enum CabinetStatus {
  ONLINE = '正常运行',
  OFFLINE = '离线',
  MAINTENANCE = '维护中'
}

export enum DoorSize {
  SMALL = '小格',
  MEDIUM = '中格',
  LARGE = '大格'
}

export enum DoorStatus {
  AVAILABLE = '空闲',
  OCCUPIED = '使用中',
  BROKEN = '损坏'
}

export interface Door {
  id: string;
  code: string;
  size: DoorSize;
  status: DoorStatus;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  isOnShelf: boolean;
  discountAmount: number;
}

export interface Cabinet {
  id: string;
  code: string;
  location: string;
  status: CabinetStatus;
  doors: Door[];
  products: Product[];
}

export type ViewState = 'LIST' | 'DETAIL';

export type TabState = 'DOORS' | 'PRODUCTS';