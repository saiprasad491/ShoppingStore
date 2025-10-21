import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StoreData {
  constructor(private sd:HttpClient){}
  getData(){
    return this.sd.get("https://fakestoreapi.com/products");
  }
  gatCategoryData(cate:string){
    return this.sd.get(`https://fakestoreapi.com/products/category/${cate}`)
  }
}
