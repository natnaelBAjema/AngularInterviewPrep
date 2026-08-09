import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../../environments/environment';
import {Observable} from 'rxjs';
import {Product, ProductResponse} from '../product';

@Injectable({
  providedIn:'root'
})
export class ProductService{
  httpClient=inject(HttpClient);
  baseUrl=`${environment.dummyEndpoint}/products`;

  getAllProducts():Observable<ProductResponse>{
    return this.httpClient.get<ProductResponse>(this.baseUrl);
  }

  getProductById(id:string):Observable<Product>{
    return this.httpClient.get<Product>(`${this.baseUrl}/${id}`);
  }
  searchProducts(query:string):Observable<ProductResponse>{
    return this.httpClient.get<ProductResponse>(`${this.baseUrl}/search?q=${query}`);
  }
  getProducts(limit:number=10, skip:number=0):Observable<ProductResponse>{
    return this.httpClient.get<ProductResponse>(`${this.baseUrl}?limit=${limit}&skip=${skip}`);
  }
}
