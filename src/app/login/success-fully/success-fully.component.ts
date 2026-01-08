import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MainPageComponent } from 'src/app/main-page/main-page.component';

@Component({
  selector: 'app-success-fully',
  templateUrl: './success-fully.component.html',
  styleUrls: ['./success-fully.component.scss']
})
export class SuccessFullyComponent implements OnInit {

  constructor(private _matDialog: MatDialog) { }

  ngOnInit(): void {
  }
  onDashboard() {
    this._matDialog.open(MainPageComponent, {
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      disableClose: true
    })
  }
}
