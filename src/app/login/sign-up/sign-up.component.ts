import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { NewLoginComponent } from '../new-login/new-login.component';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss']
})
export class SignUpComponent implements OnInit {

  constructor(private _matDailog:MatDialog) { }

  ngOnInit(): void {
  }

  Already():void{
    this._matDailog.open(NewLoginComponent,{
      width:'100vw',
      height:'100vh',
      maxWidth:'100vw',
      disableClose:true
    })
  }
}
