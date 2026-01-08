import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-main-page-dashboard',
  templateUrl: './main-page-dashboard.component.html',
  styleUrls: ['./main-page-dashboard.component.scss']
})
export class MainPageDashboardComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  onSearch(event: KeyboardEvent): void {
    const value = (event.target as HTMLInputElement).value;
    console.log(value); 
  }

}
