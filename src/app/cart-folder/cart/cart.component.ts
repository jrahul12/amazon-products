import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { BuyNowPageComponent } from 'src/app/component/buy-now/buy-now-page/buy-now-page.component';
import { MainPageComponent } from 'src/app/main-page/main-page.component';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {

  constructor(private _matDailog: MatDialog,
    private dailogRef: MatDialogRef<MainPageComponent>
  ) { }

  ngOnInit(): void {
  }
  onPayment() {
    this._matDailog.open(BuyNowPageComponent, {
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      disableClose: true,
    })
  }
  onCancel() {
    this.dailogRef.close(true)
  }
  quantity: number = 1;
  money: number = 999;     
  totalAmount: number = 999;

  increaseQty(): void {
    this.quantity++;
    this.calculateTotal();
  }

  decreaseQty(): void {
    if (this.quantity > 1) {
      this.quantity--;
      this.calculateTotal();
    }
  }

  calculateTotal(): void {
    this.totalAmount = this.money * this.quantity;
  }

  onPayAdd(): void {
    this.calculateTotal();
  }
  

}
