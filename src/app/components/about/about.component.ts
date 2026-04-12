import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [NgFor],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  values = [
    { icon: '🎯', title: 'Excellence', desc: 'We hold ourselves to the highest standard in everything we ship.' },
    { icon: '🤝', title: 'Integrity', desc: 'Honest, transparent relationships with every stakeholder we serve.' },
    { icon: '💡', title: 'Innovation', desc: 'Curiosity-driven thinking that never settles for yesterday\'s solutions.' },
    { icon: '🌍', title: 'Impact', desc: 'Technology that creates real-world change for real people.' }
  ];

  team = [
    { initials: 'SN', name: 'Sipho Nkosi', role: 'CEO & Co-Founder' },
    { initials: 'AL', name: 'Amara Langa', role: 'CTO' },
    { initials: 'JV', name: 'Johan van Wyk', role: 'Head of Design' },
    { initials: 'PM', name: 'Priya Moodley', role: 'Lead Engineer' },
    { initials: 'TS', name: 'Thabo Sithole', role: 'Product Manager' },
    { initials: 'KD', name: 'Kate Dlamini', role: 'Head of Marketing' }
  ];

  goals = [
    'Expand our AI product suite to serve 500+ clients by 2026',
    'Achieve carbon-neutral operations across all offices',
    'Launch a developer education programme in underserved communities',
    'Maintain a 98%+ client satisfaction rate year-over-year',
    'Open two new offices in East Africa and Europe'
  ];
}
