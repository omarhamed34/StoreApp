import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { AddProduct } from './add-product/add-product';

@Injectable({
  providedIn: 'root',
})
export class ProductManageService {
   private baseApi = 'https://localhost:7063/api/Product';

  constructor(private http: HttpClient) {}
 getProducts(
    pageIndex: number = 1,
    pageSize: number = 10, typeId: string = '',
    brandId: string = '',
    sortBy: string = 'priceAse',
    search: string = '',
    
   
  ): Observable<any> {  
    let params = new HttpParams()
      .set('PageIndex', pageIndex)
      .set('PageSize', pageSize);

    if (brandId) params = params.set('BrandId', brandId);
    if (typeId) params = params.set('TypeId', typeId);
    if (sortBy) params = params.set('Sort', sortBy);
    if (search) params = params.set('Search', search);
      
      
   
    return this.http.get<any>(`${this.baseApi}/GetProducts`, { params });
  }
  getById(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseApi}/GetProduct/${id}`);
  }

  addProduct(product: any, file="111"): Observable<any> {
   const Dto={
    Name: product.name,
    Description: product.description,
    Price: product.price,
    PictureUrl: file,
    ProductTypeId: product.productTypeId,
    ProductBrandId: product.productBrandId
   };

 
  

  return this.http.post(`${this.baseApi}/CreateProduct`, Dto);
}


  updateProduct(id: number, data: any): Observable<any> {
    console.log(data);
    return this.http.put(`${this.baseApi}/UpdateProduct/`+id, data);
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.baseApi}/DeleteProduct/${id}`);
  }
getAllProductBrands(): Observable<any> {
    return this.http.get(`${this.baseApi}/GetProductBrands`);
  }
  getAllProductTypes(): Observable<any> {
    return this.http.get(`${this.baseApi}/GetProductTypes`);
  }
}
