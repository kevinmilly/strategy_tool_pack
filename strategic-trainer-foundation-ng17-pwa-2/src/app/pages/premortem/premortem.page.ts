import { Component } from '@angular/core';
import { CardComponent } from '../../shared/card/card.component';
import { MatButtonModule } from '@angular/material/button';

@Component({
  standalone: true,
  imports: [CardComponent, MatButtonModule],
  template: `
    <div class="container grid">
      <app-card title="Premortem" subtitle="Stub — generate full form with Copilot using Signals + localForage.">
        <button mat-stroked-button>Coming soon</button>
      </app-card>
    </div>
  `
})
export class PremortemPage {}
