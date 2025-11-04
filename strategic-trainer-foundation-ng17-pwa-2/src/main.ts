import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterOutlet } from '@angular/router';
import { provideServiceWorker } from '@angular/service-worker';
import { isDevMode, Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { routes } from './app.routes';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MatToolbarModule, MatButtonModule],
  template: `
    <div class="app-shell">
      <mat-toolbar color="primary">
        <span class="toolbar-title">Strategic Trainer</span>
        <span style="flex:1 1 auto"></span>
        <a mat-button routerLink="/">Today</a>
        <a mat-button routerLink="/three-move">3‑Move</a>
        <a mat-button routerLink="/premortem">Premortem</a>
      </mat-toolbar>
      <router-outlet></router-outlet>
    </div>
  `
})
class AppComponent {}

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000'
    })
  ]
}).catch(err => console.error(err));
