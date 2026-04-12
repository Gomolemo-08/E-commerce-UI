import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, NgFor],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  highlights = [
    { icon: '☁️', title: 'Cloud Solutions', desc: 'Scalable infrastructure that grows with your business, powered by the latest cloud technology.' },
    { icon: '🤖', title: 'AI & Automation', desc: 'Intelligent systems that streamline workflows and unlock new dimensions of productivity.' },
    { icon: '🛡️', title: 'Cybersecurity', desc: 'Robust protection to guard your digital assets and maintain business continuity.' },
    { icon: '📱', title: 'App Development', desc: 'Beautiful, performant applications across all platforms — web, mobile, and desktop.' }
  ];

  stats = [
    { number: '150+', label: 'Clients Served' },
    { number: '12',   label: 'Years in Business' },
    { number: '98%',  label: 'Satisfaction Rate' },
    { number: '40+',  label: 'Team Members' }
  ];
}
