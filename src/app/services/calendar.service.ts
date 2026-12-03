import { Injectable } from '@angular/core';

export interface WeddingEventInfo {
  title: string;
  description: string;
  location: string;
  startDate: string;
  endDate: string;
}

@Injectable({
  providedIn: 'root'
})
export class CalendarService {
  readonly events: Record<string, WeddingEventInfo> = {
    mehendi: {
      title: 'Sangeet & Ring Ceremony | Dhruv & Vaishnavi',
      description: 'Join us to celebrate the vibrant Sangeet & Ring Ceremony of Dhruv & Vaishnavi! Sangeet & Ring Ceremony: 7.00 PM • Dinner: 8.00 PM onwards. Festive party wear.',
      location: 'White Rose Banquet, Ghaziabad',
      startDate: '20260116T133000Z',
      endDate: '20260116T180000Z'
    },
    haldi: {
      title: 'Haldi Ceremony | Dhruv & Vaishnavi',
      description: 'Auspicious Haldi ceremony of Dhruv & Vaishnavi with love, smiles and turmeric! Auspicious yellow attire.',
      location: 'At Home, Ghaziabad',
      startDate: '20260117T053000Z',
      endDate: '20260117T093000Z'
    },
    wedding: {
      title: 'Shubh Vivah (Wedding) | Dhruv & Vaishnavi',
      description: 'Sehra Bandi: 6.00 PM • Departure of Barat: 7.00 PM • Baraat Assembly at 9:00 PM followed by Varmala, Dinner & Sacred Pheras. Traditional Indian attire.',
      location: 'Vasundhara Farm The Party Lawn, Vasundhara, Ghaziabad',
      startDate: '20260117T123000Z',
      endDate: '20260117T220000Z'
    }
  };

  getGoogleCalendarUrl(key: string): string {
    const event = this.events[key];
    if (!event) return '#';
    const baseUrl = 'https://calendar.google.com/calendar/render?action=TEMPLATE';
    const params = [
      'text=' + encodeURIComponent(event.title),
      'dates=' + event.startDate + '/' + event.endDate,
      'details=' + encodeURIComponent(event.description),
      'location=' + encodeURIComponent(event.location)
    ];
    return baseUrl + '&' + params.join('&');
  }
}