import {Component, signal} from '@angular/core';
import {
  Sidebar,
  SidebarAside,
  SidebarContent, SidebarFooter,
  SidebarHeader,
  SidebarLayout, SidebarMain, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  SidebarPanel,
  SidebarSpacer, SidebarTrigger
} from 'primeng/sidebar';
import {ButtonDirective} from 'primeng/button';
import {Avatar} from 'primeng/avatar';
import {Menu} from 'primeng/menu';
import {PIcon} from '@primeicons/angular';
import {MenuItem, PrimeTemplate} from 'primeng/api';


@Component({
  selector: 'app-root',
  imports: [SidebarLayout, Sidebar, SidebarSpacer, SidebarAside, SidebarPanel, SidebarHeader, SidebarContent, SidebarFooter, SidebarMain, ButtonDirective, SidebarTrigger, SidebarMenu, SidebarMenuItem, SidebarMenuButton, Avatar, Menu, PIcon, PrimeTemplate],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  dummyProfiles = dummyProfiles();
  profile = signal<Profile | undefined>(this.dummyProfiles[0]);
  appMenuItems = signal<AppMenuItem[]>(menus());
  profileMenuItems: MenuItem[] = [];
  menuItems: MenuItem[] = [];
  isMobile = signal(false);

  open = signal(true);

  protected readonly title = signal('AngularInterviewPrep');
  constructor() {
    this.profileMenuItems = this.createProfileMenuItems(this.profile());
    this.menuItems = this.appMenuItems().map((item) => ({
       id: item.label.toLowerCase(),
      label: item.label,
      icon: item.icon,
      routerLink: item.route
    }));
  }

  selectProfile(profile: Profile) {
    this.profile.set(profile);
    this.profileMenuItems = this.createProfileMenuItems(profile);
  }

  profileInitials(profile?: Profile): string {
    return profile?.name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() ?? '';
  }

  private createProfileMenuItems(activeProfile?: Profile): MenuItem[] {
    return [
      {
        id: 'profile',
        label: 'Profile',
        items: this.dummyProfiles.map((profile) => ({
          id: profile.id,
          label: profile.name,
          initials: this.profileInitials(profile),
          active: profile.id === activeProfile?.id,
          command: () => this.selectProfile(profile)
        }))
      }
    ];
  }
}

export interface Profile {
  id:string;
  name:string;
  picture?:string;
}

export  interface AppMenuItem {
  label:string;
  icon?:string;
  route?:string;
  children?:AppMenuItem[];
}

export  function menus():AppMenuItem[]{
  return [
    {label:'Home', icon:'pi pi-home', route:'/home'},
    {label:'Reels', icon:'pi pi-video', route:'/reels'},
    {label:'Messages', icon:'pi pi-envelope',route:'/messages'},
    {label:'Notifications', icon:'pi pi-bell', route:'/notifications'},
    {label:'Profile', icon:'pi pi-user', route:'/profile'},
    {label:'Create', icon:'pi pi-plus', route:'/create'},
    {label:'Settings', icon:'pi pi-cog', route:'/settings'},
  ]}

export function dummyProfiles():Profile[]{
  return [{
    id:'1',
    name:'John Doe'
  },
    {
      id:'2',
      name:'Jane Smith'
    },
    {
      id:'3',
      name:'Alice Johnson'
    },
    {
      id:'4',
      name:'Bob Brown'
    }

  ];
}
