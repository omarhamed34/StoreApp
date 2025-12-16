import { Component, OnInit } from '@angular/core';
import { ProductService } from '../shop-services';
import { CommonModule, SlicePipe } from '@angular/common';
import { NgForOf } from '@angular/common';
import { Product } from '../../shared/models/Product';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-shop',
  imports: [FormsModule, CommonModule],
  templateUrl: './shop.html',
  styleUrl: './shop.scss',
})
export class Shop implements OnInit {
products: Product[] = [];
  brands: any[] = [];
  types: any[] = [];

  pageIndex = 1;
  pageSize = 10;
  brandId: number | null = null;
  typeId: number | null = null;
  sort: string = '';
  search: string = '';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadBrands();
    this.loadTypes();
  }
changePageSize() {
  this.pageIndex = 1; // يرجع لأول صفحة
  this.loadProducts();
}

  loadProducts() {
    this.productService
      .getProducts(
        this.pageIndex,
        this.pageSize,
        this.brandId ?? undefined,
        this.typeId ?? undefined,
        this.sort,
        this.search
      )
      .subscribe((response) => {
        this.products = response.data;
      });
  }

  loadBrands() {
    this.productService.getBrands().subscribe(res => {
      this.brands = res;
    });
  }

  loadTypes() {
    this.productService.getTypes().subscribe(res => {
      this.types = res;
    });
  }

  nextPage() {
    this.pageIndex++;
    this.loadProducts();
  }

  previousPage() {
    if (this.pageIndex > 1) this.pageIndex--;
    this.loadProducts();
  }
}
