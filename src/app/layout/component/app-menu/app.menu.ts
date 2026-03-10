import { Component, computed, isDevMode, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { AppMenuitem } from '../app-menuitem/app.menuitem';

@Component({
    selector: 'app-menu',
    standalone: true,
    imports: [CommonModule, AppMenuitem, RouterModule],
    templateUrl: './app.menu.html'
})
export class AppMenu {
    devMode = isDevMode();
    activeMenu = signal<'app' | 'template'>('app');

    private readonly appModel: MenuItem[] = [
        {
            label: 'Tareas',
            items: [
                { label: 'Inicio', icon: 'pi pi-fw pi-home', routerLink: ['/'] },
                { label: 'Mis Tareas', icon: 'pi pi-fw pi-check-square', routerLink: ['/tasks'] },
                { label: 'Hoy', icon: 'pi pi-fw pi-sun', routerLink: ['/tasks/today'] },
                { label: 'Próximas', icon: 'pi pi-fw pi-calendar', routerLink: ['/tasks/upcoming'] },
                { label: 'Completadas', icon: 'pi pi-fw pi-check-circle', routerLink: ['/tasks/completed'] }
            ]
        },
        {
            label: 'Organización',
            items: [
                { label: 'Proyectos', icon: 'pi pi-fw pi-folder', routerLink: ['/projects'] },
                { label: 'Categorías', icon: 'pi pi-fw pi-tag', routerLink: ['/categories'] }
            ]
        },
        {
            label: 'Configuración',
            items: [
                { label: 'Perfil', icon: 'pi pi-fw pi-user', routerLink: ['/profile'] },
                { label: 'Ajustes', icon: 'pi pi-fw pi-cog', routerLink: ['/settings'] }
            ]
        }
    ];

    private readonly templateModel: MenuItem[] = [
        {
            label: 'Home',
            items: [{ label: 'Dashboard', icon: 'pi pi-fw pi-home', routerLink: ['/'] }]
        },
        {
            label: 'UI Components',
            items: [
                { label: 'Form Layout', icon: 'pi pi-fw pi-id-card', routerLink: ['/uikit/formlayout'] },
                { label: 'Input', icon: 'pi pi-fw pi-check-square', routerLink: ['/uikit/input'] },
                { label: 'Button', icon: 'pi pi-fw pi-mobile', class: 'rotated-icon', routerLink: ['/uikit/button'] },
                { label: 'Table', icon: 'pi pi-fw pi-table', routerLink: ['/uikit/table'] },
                { label: 'List', icon: 'pi pi-fw pi-list', routerLink: ['/uikit/list'] },
                { label: 'Tree', icon: 'pi pi-fw pi-share-alt', routerLink: ['/uikit/tree'] },
                { label: 'Panel', icon: 'pi pi-fw pi-tablet', routerLink: ['/uikit/panel'] },
                { label: 'Overlay', icon: 'pi pi-fw pi-clone', routerLink: ['/uikit/overlay'] },
                { label: 'Media', icon: 'pi pi-fw pi-image', routerLink: ['/uikit/media'] },
                { label: 'Menu', icon: 'pi pi-fw pi-bars', routerLink: ['/uikit/menu'] },
                { label: 'Message', icon: 'pi pi-fw pi-comment', routerLink: ['/uikit/message'] },
                { label: 'File', icon: 'pi pi-fw pi-file', routerLink: ['/uikit/file'] },
                { label: 'Chart', icon: 'pi pi-fw pi-chart-bar', routerLink: ['/uikit/charts'] },
                { label: 'Timeline', icon: 'pi pi-fw pi-calendar', routerLink: ['/uikit/timeline'] },
                { label: 'Misc', icon: 'pi pi-fw pi-circle', routerLink: ['/uikit/misc'] }
            ]
        },
        {
            label: 'Pages',
            icon: 'pi pi-fw pi-briefcase',
            items: [
                { label: 'Landing', icon: 'pi pi-fw pi-globe', routerLink: ['/landing'] },
                {
                    label: 'Auth',
                    icon: 'pi pi-fw pi-user',
                    path: 'auth',
                    items: [
                        { label: 'Login', icon: 'pi pi-fw pi-sign-in', routerLink: ['/auth/login'] },
                        { label: 'Error', icon: 'pi pi-fw pi-times-circle', routerLink: ['/auth/error'] },
                        { label: 'Access Denied', icon: 'pi pi-fw pi-lock', routerLink: ['/auth/access'] }
                    ]
                },
                { label: 'Crud', icon: 'pi pi-fw pi-pencil', routerLink: ['/pages/crud'] },
                { label: 'Not Found', icon: 'pi pi-fw pi-exclamation-circle', routerLink: ['/pages/notfound'] },
                { label: 'Empty', icon: 'pi pi-fw pi-circle-off', routerLink: ['/pages/empty'] }
            ]
        },
        {
            label: 'Get Started',
            items: [
                { label: 'Documentation', icon: 'pi pi-fw pi-book', routerLink: ['/documentation'] },
                { label: 'View Source', icon: 'pi pi-fw pi-github', url: 'https://github.com/primefaces/sakai-ng', target: '_blank' }
            ]
        }
    ];

    currentModel = computed(() => (this.activeMenu() === 'app' ? this.appModel : this.templateModel));
}
