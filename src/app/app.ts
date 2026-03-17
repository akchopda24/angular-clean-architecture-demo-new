import { Component, OnInit } from '@angular/core';
import { LayoutService } from './core/services/layout.service';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`
})
export class App implements OnInit {

  constructor(private layoutService: LayoutService) {}

  ngOnInit() {
    this.layoutService.initTheme();
    this.layoutService.initSidebar();
  }
}