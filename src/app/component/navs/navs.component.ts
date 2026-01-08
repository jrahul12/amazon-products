import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-navs',
  templateUrl: './navs.component.html',
  styleUrls: ['./navs.component.scss']
})
export class NavsComponent implements OnInit {


  prodArr: any

  baseURL = "https://amazon-node-nine.vercel.app/api/products"

  constructor(
    private _http: HttpClient
  ) { }
  ngOnInit(): void {
    this._http.get(this.baseURL)
      .subscribe({
        next: res => {
          // console.log(res);
          this.prodArr = res;
        },
        error: err => {
          console.log(err);
        }
      })

  }
}
