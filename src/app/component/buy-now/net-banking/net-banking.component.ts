import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { BuyNowPageComponent } from '../buy-now-page/buy-now-page.component';
import { DoneComponent } from '../done/done.component';

@Component({
  selector: 'app-net-banking',
  templateUrl: './net-banking.component.html',
  styleUrls: ['./net-banking.component.scss']
})
export class NetBankingComponent implements OnInit {

  constructor(private dialogRef: MatDialogRef<BuyNowPageComponent>,
    private _matDailog: MatDialog
  ) { }

  ngOnInit(): void {
  }
  onSubmit() {
    let dialog = this._matDailog.open(DoneComponent, {
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      panelClass: 'full-screen-dialog',
      disableClose: true,
    })
  }
  onCancel() {
    this.dialogRef.close(true)
  }

}
