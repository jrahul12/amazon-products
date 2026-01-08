import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CartComponent } from 'src/app/cart-folder/cart/cart.component';
import { NewLoginComponent } from 'src/app/login/new-login/new-login.component';
import { SignUpComponent } from 'src/app/login/sign-up/sign-up.component';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {

  constructor(private _matDailog: MatDialog) { }

  ngOnInit(): void {
  }

  onLogin() {
    let dailog = this._matDailog.open(NewLoginComponent, {
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      disableClose: true
    })
  }
  onSignUp() {
    let dailog = this._matDailog.open(SignUpComponent, {
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      disableClose: true
    })
  }
  onCart() {
    this._matDailog.open(CartComponent, {
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      disableClose: true
    })
  }
}
