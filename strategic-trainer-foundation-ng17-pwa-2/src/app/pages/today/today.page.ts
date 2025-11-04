import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { CardComponent } from '../../shared/card/card.component';

@Component({
  standalone: true,
  imports: [RouterModule, MatButtonModule, CardComponent],
  template: `
    <div class="container grid">
      <app-card title="Morning Rehearsal (5 min)" subtitle="Visualize → 3 failures → execute Plan B">
        <a mat-flat-button color="primary" routerLink="/three-move">Quick 3‑Move Capture</a>
      </app-card>
      <app-card title="Premortem" subtitle="List failures, pick likely, set fail‑safe">
        <a mat-stroked-button routerLink="/premortem">Open Premortem</a>
      </app-card>
    </div>
  `
})
export class TodayPage {}
