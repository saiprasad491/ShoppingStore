import { Component } from '@angular/core';
import { StoreData } from './store-data';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  products:any[]=[];
  count:number=0;
  constructor(private sd:StoreData){
    this.sd.getData().subscribe((data:any)=>this.products=data);
  }
  AddCart(id:number){
    this.count++;
  }
  category(cate:string){
    if(cate=='All'){
      this.sd.getData().subscribe((data:any)=>this.products=data);
      return;
    }
    this.sd.gatCategoryData(cate).subscribe((data:any)=>this.products=data);
  }
}
