import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MainPageComponent } from './main-page/main-page.component';
import { MainPageDashboardComponent } from './main-page-dashboard/main-page-dashboard.component';
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatCardModule } from "@angular/material/card";
import { MatDividerModule } from "@angular/material/divider";
import { MatDialogModule } from "@angular/material/dialog";
import { MatSnackBarModule } from "@angular/material/snack-bar";
import { MatMenuModule } from "@angular/material/menu";
import { CardsDashboardComponent } from './component/cards-dashboard/cards-dashboard.component';
import { CardsUiComponent } from './component/cards-ui/cards-ui.component';
import { HttpClientModule } from '@angular/common/http';
import { SingleCardComponent } from './component/single-card/single-card.component';
import { SingleCardDashboardComponent } from './component/single-card-dashboard/single-card-dashboard.component';
import { SinglePageComponent } from './component/single-page/single-page.component';
import { SinglePage1Component } from './component/single-page1/single-page1.component';
import { NavbarComponent } from './component/navbar/navbar.component';
import { BuyNowPageComponent } from './component/buy-now/buy-now-page/buy-now-page.component';
import { FormsModule } from "@angular/forms";
import { BuyNowMainComponent } from './component/buy-now/buy-now-main/buy-now-main.component';
import { UpiDashComponent } from './component/buy-now/upi-dash/upi-dash.component';
import { DoneComponent } from './component/buy-now/done/done.component';
import { CreaditDebitComponent } from './component/buy-now/creadit-debit/creadit-debit.component';
import { EmiComponent } from './component/buy-now/emi/emi.component';
import { NetBankingComponent } from './component/buy-now/net-banking/net-banking.component';
import { CashOnDelComponent } from './component/buy-now/cash-on-del/cash-on-del.component';
import { NewLoginComponent } from './login/new-login/new-login.component';
import { SignUpComponent } from './login/sign-up/sign-up.component';
import { SuccessFullyComponent } from './login/success-fully/success-fully.component';
import { MatTabsModule } from "@angular/material/tabs";
import { LoginMainComponent } from './login/login-main/login-main.component';
import { NavsComponent } from './component/navs/navs.component';
import { CartComponent } from './cart-folder/cart/cart.component';
@NgModule({
  declarations: [
    AppComponent,
    MainPageComponent,
    MainPageDashboardComponent,
    CardsDashboardComponent,
    CardsUiComponent,
    SingleCardComponent,
    SingleCardDashboardComponent,
    SinglePageComponent,
    SinglePage1Component,
    NavbarComponent,
    BuyNowPageComponent,
    BuyNowMainComponent,
    UpiDashComponent,
    DoneComponent,
    CreaditDebitComponent,
    EmiComponent,
    NetBankingComponent,
    CashOnDelComponent,
    NewLoginComponent,
    SignUpComponent,
    SuccessFullyComponent,
    LoginMainComponent,
    NavsComponent,
    CartComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatDividerModule,
    MatDialogModule,
    MatSnackBarModule,
    MatMenuModule,
    HttpClientModule,
    FormsModule,
    MatTabsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
