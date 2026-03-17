import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { MENU_CONFIG, MenuItem } from '../../config/menu.config';
import { LayoutService } from '../../core/services/layout.service';
import { BreakpointObserver } from '@angular/cdk/layout';
import { Subscription } from 'rxjs';
import { ChangeDetectorRef } from '@angular/core';
import {
  trigger,
  transition,
  style,
  animate
} from '@angular/animations';

@Component({
  standalone: true,
  selector: 'app-layout',
  imports: [CommonModule, RouterModule],
  templateUrl: './app-layout.component.html',
  styleUrls: ['./app-layout.component.scss'],
  animations: [
    trigger('fadeAnimation', [
      transition('* <=> *', [
        style({ opacity: 0 }),
        animate('150ms ease-in', style({ opacity: 1 }))
      ])
    ])
  ]
})
export class AppLayoutComponent implements OnInit, OnDestroy {

  sidebarOpen = true;
  isMobile = false;

  menuItems: MenuItem[] = [];
  currentUser: any;
  userRole!: string;

  private sub = new Subscription();

  constructor(
    private auth: AuthService,
    private router: Router,
    private layoutService: LayoutService,
    private breakpointObserver: BreakpointObserver,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.currentUser = this.auth.getCurrentUser();

    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }

    this.userRole = this.currentUser.role?.toLowerCase();

    this.menuItems = MENU_CONFIG.filter(m =>
      m.roles.includes(this.userRole)
    );

    // Sidebar state subscription
    this.sub.add(
      this.layoutService.sidebarOpen$.subscribe(state => {
        this.sidebarOpen = state;
      })
    );

    // Breakpoint detection
    this.sub.add(
  this.breakpointObserver
    .observe(['(max-width: 768px)'])
    .subscribe(result => {

      this.isMobile = result.matches;

      if (this.isMobile) {
        this.layoutService.closeSidebar();
      } else {
        this.layoutService.openSidebar();
      }

      // 🔥 Force Angular to update immediately
      this.cdr.detectChanges();

      // 🔥 Force browser layout recalculation
      requestAnimationFrame(() => {
        window.dispatchEvent(new Event('resize'));
      });
    })
);
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  toggleSidebar() {
    this.layoutService.toggleSidebar();
  }

  toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}