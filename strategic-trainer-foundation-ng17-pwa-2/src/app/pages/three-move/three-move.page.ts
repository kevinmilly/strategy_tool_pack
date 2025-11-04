import { Component, signal, effect } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CardComponent } from '../../shared/card/card.component';
import { NgFor } from '@angular/common';
import { kvGet, kvSet } from '../../core/storage/localforage';

type ThreeMove = { id:number; ts:number; plan:string; reaction:string; counter:string; trigger?:string|null };
const KEY = 'threeMoves';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule, CardComponent, NgFor],
  template: `
    <div class="container grid">
      <app-card title="3‑Move Capture" subtitle="Plan → Reaction → Counter → Trigger">
        <form class="grid" (ngSubmit)="saveMove()" [formGroup]="form">
          <mat-form-field appearance="outline"><mat-label>Plan</mat-label>
            <textarea matInput rows="2" formControlName="plan"></textarea>
          </mat-form-field>
          <mat-form-field appearance="outline"><mat-label>Expected Reaction</mat-label>
            <textarea matInput rows="2" formControlName="reaction"></textarea>
          </mat-form-field>
          <mat-form-field appearance="outline"><mat-label>Your Counter</mat-label>
            <textarea matInput rows="2" formControlName="counter"></textarea>
          </mat-form-field>
          <mat-form-field appearance="outline"><mat-label>Trigger (optional)</mat-label>
            <input matInput formControlName="trigger" />
          </mat-form-field>
          <button mat-flat-button color="primary" type="submit" [disabled]="form.invalid">Save 3‑Move</button>
        </form>
      </app-card>

      <app-card title="History" subtitle="Newest first">
        <div *ngFor="let m of moves()">
          <div class="card" style="margin-bottom:8px;">
            <div><b>{{ m.plan }}</b></div>
            <div>→ {{ m.reaction }}</div>
            <div>↳ {{ m.counter }}</div>
            <div *ngIf="m.trigger">⏱ {{ m.trigger }}</div>
          </div>
        </div>
      </app-card>
    </div>
  `
})
export class ThreeMovePage {
  moves = signal<ThreeMove[]>([]);

  form = this.fb.group({
    plan: ['', Validators.required],
    reaction: ['', Validators.required],
    counter: ['', Validators.required],
    trigger: ['']
  });

  constructor(private fb: FormBuilder, private sb: MatSnackBar) {
    kvGet<ThreeMove[]>(KEY, []).then(list => this.moves.set(list));
    effect(() => { kvSet(KEY, this.moves()); });
  }

  saveMove() {
    if (this.form.invalid) return;
    const v = this.form.value;
    const entry: ThreeMove = {
      id: Date.now(), ts: Date.now(),
      plan: v.plan!, reaction: v.reaction!, counter: v.counter!, trigger: v.trigger || null
    };
    this.moves.set([entry, ...this.moves()]);
    this.sb.open('Saved ✔', 'OK', { duration: 1500 });
    this.form.reset();
  }
}
