import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-cards-dashboard',
  templateUrl: './cards-dashboard.component.html',
  styleUrls: ['./cards-dashboard.component.scss']
})
export class CardsDashboardComponent implements OnInit {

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
