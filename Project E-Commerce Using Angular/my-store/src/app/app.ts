import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from './core/nav-bar/nav-bar';
import { HttpClient } from '@angular/common/http';
import { NgForOf } from '@angular/common';
import { Pagination } from './shared/models/Pagination';
import { Product } from './shared/models/Product';
import { CommonModule, SlicePipe } from '@angular/common';
import { Shop } from "./shop/shop/shop"; // 👈 استورد SlicePipe
@Component({
  selector: 'app-root',
  imports: [NavBar,
    CommonModule,
    RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App  {
  title = 'Store App';
  products: any[] = [];
;  
  constructor(private httpClient: HttpClient) {

  }

  
}
