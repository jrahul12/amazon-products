import { Component, Inject, Input } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Iproduct } from '../../model/interface';
import { UpiDashComponent } from '../upi-dash/upi-dash.component';
import { CreaditDebitComponent } from '../creadit-debit/creadit-debit.component';
import { EmiComponent } from '../emi/emi.component';
import { NetBankingComponent } from '../net-banking/net-banking.component';
import { CashOnDelComponent } from '../cash-on-del/cash-on-del.component';
import { SinglePageComponent } from '../../single-page/single-page.component';

@Component({
  selector: 'app-buy-now-page',
  templateUrl: './buy-now-page.component.html',
  styleUrls: ['./buy-now-page.component.scss']
})
export class BuyNowPageComponent {

  @Input() getData!: Iproduct
  constructor(private _matDialog: MatDialog,
    private dailogRef:MatDialogRef<SinglePageComponent>
  ) { }
  onUpi(): void {
    let dialog = this._matDialog.open(UpiDashComponent, {
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      panelClass: 'full-screen-dialog',
      disableClose: true,
    })
  }
  onDebit(): void {
    let dialog = this._matDialog.open(CreaditDebitComponent, {
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      panelClass: 'full-screen-dialog',
      disableClose: true,
    })
  }
  onEmi(): void {
    let dialog = this._matDialog.open(EmiComponent, {
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      panelClass: 'full-screen-dialog',
      disableClose: true,
    })
  }
  onNetBank() {
    let dialog = this._matDialog.open(NetBankingComponent, {
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      panelClass: 'full-screen-dialog',
      disableClose: true,
    })
  }
  onCashOn() {
    let dialog = this._matDialog.open(CashOnDelComponent, {
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      panelClass: 'full-screen-dialog',
      disableClose: true,
    })
  }
  onCancel(){
    this.dailogRef.close(true)
  }
}
