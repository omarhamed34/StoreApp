import { Component, OnInit } from '@angular/core';
import { Product } from '../../../shared/models/Product';
import { Router } from '@angular/router';
import { ProductManageService } from '../product-manage-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AddProductDto } from '../../../shared/models/AddProductDto';

@Component({
  selector: 'app-add-product',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-product.html',
  styleUrl: './add-product.scss',
})

export class AddProduct implements OnInit {
  constructor(private router: Router,private service:ProductManageService) {}
  ngOnInit(): void {
  this.service.getAllProductBrands().subscribe(res => this.productBrands = res);
  this.service.getAllProductTypes().subscribe(res => this.productTypes = res);
  }

  product: AddProductDto = {
    name: '',
    description: '',
    price: 0,
    pictureUrl: '',
    productTypeId: 0,
    productBrandId: 0
  };

  imagePreview: string | ArrayBuffer | null = null;
  selectedFile: File | null = null;

  productTypes :any= [
    
  ];

  productBrands :any= [];

  
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;

      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

 submit() {
    this.service.addProduct(this.product).subscribe({
      next: () => this.router.navigate(['/products']),
      error: (err) => console.error(err)
    });
  }

}