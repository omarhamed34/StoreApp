import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Pagination } from '../shared/models/Pagination';
import { Product } from '../shared/models/Product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private baseUrl = 'https://localhost:7063/api/Product';

  constructor(private http: HttpClient) {}

  getProducts(
    pageIndex: number = 1,
    pageSize: number = 10,
    brandId?: number,
    typeId?: number,
    sort?: string,
    search?: string
  ): Observable<Pagination<Product[]>> {

    let params = new HttpParams()
      .set('PageIndex', pageIndex)
      .set('PageSize', pageSize);

    if (brandId) params = params.set('BrandId', brandId);
    if (typeId) params = params.set('TypeId', typeId);
    if (sort) params = params.set('Sort', sort);
    if (search) params = params.set('Search', search);

    return this.http.get<Pagination<Product[]>>(`${this.baseUrl}/GetProducts`, { params });
  }getBrands() {
  return this.http.get<any[]>(this.baseUrl + '/GetProductBrands');
}

getTypes() {
  return this.http.get<any[]>(this.baseUrl + '/GetProductTypes');
}

}
