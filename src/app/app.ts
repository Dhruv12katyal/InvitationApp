import { Component, signal } from '@angular/core';
import { EntryEnvelopeComponent } from './components/entry-envelope/entry-envelope.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { InvitationCardComponent } from './components/invitation-card/invitation-card.component';
import { CoupleComponent } from './components/couple/couple.component';
import { EventsComponent } from './components/events/events.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    EntryEnvelopeComponent,
    NavbarComponent,
    HeroComponent,
    InvitationCardComponent,
    CoupleComponent,
    EventsComponent,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly hasEntered = signal(false);

  onEntryComplete(): void {
    this.hasEntered.set(true);
  }
}