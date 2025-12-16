import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, switchMap } from 'rxjs';
import { ProductManageService } from '../product-manage-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-product',
  imports: [CommonModule,FormsModule],
  templateUrl: './edit-product.html',
  styleUrl: './edit-product.scss',
})
export class EditProduct implements OnInit{
product$: Observable<any>= new Observable<any>();
  productId: number=0;
  productForm: any = {
    name: '',
    description: '',
    price: 0,
    pictureUrl: null,
    productTypeId: 0,
    productBrandId: 0
  };
  fileToUpload: File | null = null;
  productTypes :any= [
    
  ];

  productBrands :any= [];
  constructor(
    private route: ActivatedRoute,
    private productService: ProductManageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Get product id from route parameters
    this.route.params.subscribe(params => {
      this.productId = +params['id'];
      console.log(this.productId);
      this.loadProductData();
    });
    this.productService.getAllProductBrands().subscribe(res => this.productBrands = res);
  this.productService.getAllProductTypes().subscribe(res => this.productTypes = res);
  }

  loadProductData() {
    this.productService.getById(this.productId).subscribe(product=>{
      
        console.log(product);
        this.productForm.name = product.name;
        this.productForm.description = product.description;
        this.productForm.price = product.price;
        this.productForm.pictureUrl = product.pictureUrl;
        this.productForm.productTypeId = product.productTypeId;
        this.productForm.productBrandId = product.productBrandId;
        this.productId = product.id;
        return this.product$;
   } )
  }

  handleFileInput(files: FileList) {
    this.fileToUpload = files.item(0);
  }

  submit() {
    const Dto={
      Id:this.productId,
    Name: this.productForm.name,
    Description: this.productForm.description,
    Price: this.productForm.price,
    pictureUrl: this.productForm.pictureUrl,
    ProductTypeId: this.productForm.productTypeId,
    ProductBrandId: this.productForm.productBrandId
   };
   

    this.productService.updateProduct(this.productId, Dto).subscribe({
      next: res => {
        this.router.navigate(['/products']);  // Redirect to product list page
      },
      error: err => {
        console.error('Error updating product:', err);
      }
    });
  }
}
