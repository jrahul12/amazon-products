import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { HttpClient } from '@angular/common/http';
import { BuyNowPageComponent } from '../buy-now/buy-now-page/buy-now-page.component';

@Component({
  selector: 'app-single-page',
  templateUrl: './single-page.component.html',
  styleUrls: ['./single-page.component.scss']
})
export class SinglePageComponent implements OnInit {
  product: any;
  selectedImage!: string;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { apiUrl: string },
    private http: HttpClient,
    private dialogRef: MatDialogRef<SinglePageComponent>,
    private _matDialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.http.get(this.data.apiUrl).subscribe((res: any) => {
      this.product = res;
      this.selectedImage = this.product.images?.[0]; 
    });
  }

  onSelectedImg(img: string): void {
    this.selectedImage = img;
  }

  onBuyNow(): void {
    let dialog = this._matDialog.open(BuyNowPageComponent, {
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      panelClass: 'full-screen-dialog',
      disableClose: true,
    })
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}