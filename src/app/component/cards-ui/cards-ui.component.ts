import { Component, Input, OnInit } from '@angular/core';
import { Iproduct } from '../model/interface';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { SinglePageComponent } from '../single-page/single-page.component';
import { CartComponent } from 'src/app/cart-folder/cart/cart.component';
import { BuyNowPageComponent } from '../buy-now/buy-now-page/buy-now-page.component';

@Component({
  selector: 'app-cards-ui',
  templateUrl: './cards-ui.component.html',
  styleUrls: ['./cards-ui.component.scss']
})
export class CardsUiComponent implements OnInit {

  @Input() prodArr !: Array<Iproduct>

  constructor(private _matDialog: MatDialog) { }

  ngOnInit(): void {
  }

  onNextPage(productId: any): void {
    console.log('Clicked id:', productId);

    this._matDialog.open(SinglePageComponent, {
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      panelClass: 'full-screen-dialog',
      disableClose: true,
      data: {
        apiUrl: `https://amazon-node-nine.vercel.app/api/products/${productId}`
      }
    });
  }

  onCart() {
    this._matDialog.open(CartComponent, {
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      panelClass: 'full-screen-dialog',
      disableClose: true,
    })
  }
  liked: boolean = false;

  selectedId: string | null = null;

  onLike(p: any): void {
    this.selectedId = p._id;
  }
  inCart: boolean = false;

  onBuyNow() {
    this._matDialog.open(BuyNowPageComponent, {
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      panelClass: 'full-screen-dialog',
      disableClose: true,
    })
  }

  cartCount = 0;

  increaseCartCount() {
    this.cartCount++;
  }

}



