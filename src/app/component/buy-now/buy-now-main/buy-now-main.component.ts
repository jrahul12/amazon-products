import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-buy-now-main',
  templateUrl: './buy-now-main.component.html',
  styleUrls: ['./buy-now-main.component.scss']
})
export class BuyNowMainComponent implements OnInit {

  constructor(private _http: HttpClient
  ){}
  prodArr: any

  baseURL = "https://amazon-node-nine.vercel.app/api/products"
  ngOnInit(): void {
    this._http.get(this.baseURL)
      .subscribe({
        next: (res: any) => {
          // console.log(res);
          this.prodArr = res;
        },
        error: (err: any) => {
          console.log(err);
        }
      })

  }
}
