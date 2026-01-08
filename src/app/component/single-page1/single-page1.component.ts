import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../model/interface';

@Component({
  selector: 'app-single-page1',
  templateUrl: './single-page1.component.html',
  styleUrls: ['./single-page1.component.scss']
})
export class SinglePage1Component implements OnInit {
  products!: Iproduct[];

  constructor() { }

  ngOnInit(): void {
  }

}
