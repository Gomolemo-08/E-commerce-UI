import { Component } from '@angular/core';
import { NgFor, DatePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [NgFor, DatePipe, UpperCasePipe],
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css']
})
export class BlogComponent {
  posts = [
    {
      emoji: '🤖',
      gradient: 'linear-gradient(135deg,#1a1a2e,#16213e)',
      tag: 'AI & Automation',
      title: 'How AI is Reshaping Enterprise Software in 2025',
      excerpt: 'From predictive analytics to autonomous agents, we explore the biggest AI trends transforming how companies build and operate software this year.',
      date: new Date('2025-03-10'),
      author: 'Amara Langa'
    },
    {
      emoji: '☁️',
      gradient: 'linear-gradient(135deg,#0d1b2a,#1b2838)',
      tag: 'Cloud',
      title: 'Case Study: How We Cut Infrastructure Costs by 40% for RetailCo',
      excerpt: 'A deep dive into our cloud optimisation engagement with one of South Africa\'s largest retail chains — the challenges, the strategy, and the results.',
      date: new Date('2025-02-22'),
      author: 'Johan van Wyk'
    },
    {
      emoji: '🛡️',
      gradient: 'linear-gradient(135deg,#12012b,#200040)',
      tag: 'Security',
      title: '5 Cybersecurity Mistakes Every Growing Startup Makes',
      excerpt: 'Our security team breaks down the most common vulnerabilities we find during audits — and how to fix them before attackers find them first.',
      date: new Date('2025-01-15'),
      author: 'Priya Moodley'
    },
    {
      emoji: '🌍',
      gradient: 'linear-gradient(135deg,#1c2b1c,#0a1a0a)',
      tag: 'Company News',
      title: 'NovaTech Launches Developer Education Initiative in Soweto',
      excerpt: 'We\'re proud to announce our partnership with three Soweto high schools to introduce coding, cloud fundamentals, and AI concepts to students aged 15–18.',
      date: new Date('2024-12-03'),
      author: 'Sipho Nkosi'
    }
  ];
}
