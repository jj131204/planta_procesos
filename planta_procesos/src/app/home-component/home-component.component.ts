import { Component, OnInit } from '@angular/core';
import { ButtonModule } from 'primeng/button';
@Component({
  selector: 'app-home-component',
  templateUrl: './home-component.component.html',
  styleUrls: ['./home-component.component.css'],
  imports: [ButtonModule]
})
export class HomeComponentComponent implements OnInit {


  constructor() { }

  ngOnInit() {
  }

}
