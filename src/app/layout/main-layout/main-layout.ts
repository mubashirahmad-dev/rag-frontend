import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
	selector: 'app-main-layout',
	imports: [
		RouterOutlet,
		RouterLink,
		RouterLinkActive,
		MatSidenavModule,
		MatListModule,
		MatIconModule,
		MatToolbarModule,
		MatTooltipModule,
	],
	templateUrl: './main-layout.html',
	styleUrl: './main-layout.scss',
})
export class MainLayout {
	isSidebarOpened = signal(true);

	toggleSidebar() {
		this.isSidebarOpened.update((value) => !value);
	}
}
