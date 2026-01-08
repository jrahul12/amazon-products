import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { UpiDashComponent } from '../upi-dash/upi-dash.component';

@Component({
  selector: 'app-done',
  templateUrl: './done.component.html',
  styleUrls: ['./done.component.scss']
})
export class DoneComponent implements OnInit {

  constructor(private dialogRef:MatDialogRef<UpiDashComponent>) { }

  ngOnInit(): void {
  }
  onCancel():void{
    this.dialogRef.close(true)
  }

}
