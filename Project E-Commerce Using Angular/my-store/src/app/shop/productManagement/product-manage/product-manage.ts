import { Component, OnInit } from '@angular/core';
import { map, Observable, startWith, Subject, switchMap, tap } from 'rxjs';
import { ProductManageService } from '../product-manage-service';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-product-manage',
  imports: [FormsModule,CommonModule, RouterModule],
  templateUrl: './product-manage.html',
  styleUrl: './product-manage.scss',
})
export class ProductManage implements OnInit {

delete(id: number) {
    Swal.fire({
      title: 'هل أنت متأكد؟',
      text: 'لن تتمكن من التراجع عن الحذف!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'نعم، احذفه!',
      cancelButtonText: 'إلغاء'
    }).then(result => {
      if (result.isConfirmed) {
        this.productService.deleteProduct(id).subscribe({
          next: () => {
            Swal.fire('تم الحذف', 'تم حذف نوع الصنف بنجاح', 'success');
            this.refresh$.next();
          },
          error: () => {
            Swal.fire('خطأ', 'حدث خطأ أثناء الحذف', 'error');
          }
        });
      }
    });
  }

goToEdit(id: number) {
this.router.navigate(['/products/Edit/'+id]);
}
products$!: Observable<any>;

  // filters
  search = '';
  categoryId = '';
  brandId = '';
  typeId = '';
  sortBy = 'nameAsc';

  // pagination
  pageIndex = 1;
  pageSize = 10;
  totalPages = 1;

  // dropdown data
  categories: any[] = [];
  brands: any[] = [];
  types: any[] = [];

  private refresh$ = new Subject<void>();

  constructor(
    private productService: ProductManageService,
   
    private router: Router
  ) {}

  ngOnInit() {
    this.loadFilters();

   this.products$ = this.refresh$.pipe(
  startWith(null),
  switchMap(() =>
    this.productService.getProducts(
      this.pageIndex,
      this.pageSize,
      this.typeId,
      this.brandId,
      this.sortBy,
      this.search
    )
  ),
  tap(({ count }) => {
    this.totalPages = Math.ceil(count / this.pageSize);
  }),
  map(res => res.data) // لو الـ template محتاج Array فقط
);

    console.log(this.products$);  
  }

  loadFilters() {
   
    this.productService.getAllProductBrands().subscribe(res => this.brands = res);
    this.productService.getAllProductTypes().subscribe(res => this.types = res);
  }

  applyFilters() {
    this.pageIndex = 1;
    this.refresh$.next();
  }

  changePage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.pageIndex = page;
    this.refresh$.next();
  }

  goToAddProduct() {
    this.router.navigate(['/products/add']);
  }
}
