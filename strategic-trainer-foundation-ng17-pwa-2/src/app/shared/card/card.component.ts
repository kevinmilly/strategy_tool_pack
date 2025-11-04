import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { NgIf } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-card',
  imports: [MatCardModule, NgIf],
  template: `
    <mat-card class="card">
      <mat-card-header>
        <mat-card-title>{{ title }}</mat-card-title>
        <mat-card-subtitle *ngIf="subtitle">{{ subtitle }}</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <ng-content></ng-content>
      </mat-card-content>
    </mat-card>
  `
})
export class CardComponent {
  @Input() title = '';
  @Input() subtitle?: string;
}
