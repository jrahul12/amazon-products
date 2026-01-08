import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { BuyNowPageComponent } from '../buy-now-page/buy-now-page.component';
import { DoneComponent } from '../done/done.component';

@Component({
  selector: 'app-upi-dash',
  templateUrl: './upi-dash.component.html',
  styleUrls: ['./upi-dash.component.scss']
})
export class UpiDashComponent  {

  constructor(
    private _matDialog:MatDialog
    ,private dialogRef:MatDialogRef<BuyNowPageComponent>) { }

  onSubmit():void{
    let dialog=this._matDialog.open(DoneComponent,{
      width:'100vw',
      height:'100vh',
      maxWidth:'100vw',
      disableClose:true
    })
  }
onCancel():void{
  this.dialogRef.close(true)
}

}
