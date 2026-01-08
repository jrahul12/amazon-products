import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { BuyNowPageComponent } from '../buy-now-page/buy-now-page.component';
import { DoneComponent } from '../done/done.component';

@Component({
  selector: 'app-creadit-debit',
  templateUrl: './creadit-debit.component.html',
  styleUrls: ['./creadit-debit.component.scss']
})
export class CreaditDebitComponent implements OnInit {
  paymentMode: any;

  constructor(private dialogRef: MatDialogRef<BuyNowPageComponent>,
    private _matDialog: MatDialog
  ) { }

  ngOnInit(): void {
  }
  onSubmit(): void {
    let dialog=this._matDialog.open(DoneComponent,{
      width:'100vw',
      height:'100vh',
      maxWidth:'100vw',
      disableClose:true
    })
  }
  onCancel(): void {
    this.dialogRef.close(true)
  }
}
