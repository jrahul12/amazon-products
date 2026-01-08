import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { SuccessFullyComponent } from '../success-fully/success-fully.component';

@Component({
  selector: 'app-new-login',
  templateUrl: './new-login.component.html',
  styleUrls: ['./new-login.component.scss']
})
export class NewLoginComponent implements OnInit {

  constructor(private _matDailog: MatDialog) { }

  ngOnInit(): void {
  }
  onSuccess() {
    this._matDailog.open(SuccessFullyComponent, {
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      disableClose: true
    })
  }
}
