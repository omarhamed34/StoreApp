// src/app/shared/models/ShopParams.ts
export class ShopParams {
  brandId?: number;
  typeId?: number;
  sort: string = 'name';       // default sort by name
  pageNumber: number = 1;
  pageSize: number = 6;
  search?: string;
}
