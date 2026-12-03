import { Component, inject, ElementRef, viewChild, viewChildren, AfterViewInit, OnDestroy } from '@angular/core';
import { CalendarService } from '../../services/calendar.service';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [],
  templateUrl: './events.component.html',
  styleUrl: './events.component.css'
})
export class EventsComponent implements AfterViewInit, OnDestroy {
  readonly calendarService = inject(CalendarService);
  readonly timelineTrackRef = viewChild<ElementRef<HTMLElement>>('timelineTrack');
  readonly timelineItems = viewChildren<ElementRef<HTMLElement>>('timelineItem');

  private observer?: IntersectionObserver;
  private scrollListener?: () => void;

  ngAfterViewInit(): void {
    const trackEl = this.timelineTrackRef()?.nativeElement;
    const itemEls = this.timelineItems().map((ref) => ref.nativeElement);

    if (!trackEl || itemEls.length === 0) {
      return;
    }

    // Enable scroll-reveal only after JS initializes, then immediately reveal anything in/above viewport
    trackEl.classList.add('anim-enabled');

    const checkVisible = (): void => {
      const triggerBottom = window.innerHeight * 0.92;

      if (trackEl.getBoundingClientRect().top <= triggerBottom) {
        trackEl.classList.add('in-view');
      }

      itemEls.forEach((el) => {
        if (el.getBoundingClientRect().top <= triggerBottom) {
          el.classList.add('in-view');
        }
      });
    };

    checkVisible();

    if (typeof IntersectionObserver !== 'undefined') {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              this.observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01 }
      );

      this.observer.observe(trackEl);
      itemEls.forEach((el) => this.observer?.observe(el));
    }

    this.scrollListener = () => checkVisible();
    window.addEventListener('scroll', this.scrollListener, { passive: true });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.scrollListener) {
      window.removeEventListener('scroll', this.scrollListener);
    }
  }
}
