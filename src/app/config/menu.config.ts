export interface MenuItem {
  label: string;
  icon: string;
  path: string;
  roles: string[];
}

export const MENU_CONFIG: MenuItem[] = [
  {
    label: 'Dashboard',
    icon: '📊',
    path: 'dashboard',
    roles: ['admin', 'user']
  },
  {
    label: 'Forms',
    icon: '📝',
    path: 'forms',
    roles: ['admin']
  }
];