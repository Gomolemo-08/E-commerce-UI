import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [NgFor],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent {
  services = [
    {
      num: '01 — CLOUD',
      icon: '☁️',
      title: 'Cloud Infrastructure',
      desc: 'Design, migration, and management of scalable cloud environments on AWS, Azure, and GCP. We ensure 99.9% uptime with proactive monitoring and automated failovers.'
    },
    {
      num: '02 — AI',
      icon: '🤖',
      title: 'AI & Machine Learning',
      desc: 'Custom ML models, natural language processing, and intelligent automation pipelines that integrate seamlessly with your existing technology stack.'
    },
    {
      num: '03 — DEV',
      icon: '💻',
      title: 'Software Development',
      desc: 'Full-stack application development using Angular, React, Node.js, and modern frameworks. We deliver production-ready code on time, every time.'
    },
    {
      num: '04 — SEC',
      icon: '🛡️',
      title: 'Cybersecurity',
      desc: 'Penetration testing, security audits, compliance consulting, and ongoing threat monitoring to protect your organisation\'s digital perimeter.'
    },
    {
      num: '05 — DATA',
      icon: '📊',
      title: 'Data Analytics',
      desc: 'Business intelligence dashboards, data warehousing, and real-time analytics solutions that turn raw data into actionable insights.'
    },
    {
      num: '06 — CONSULT',
      icon: '🗺️',
      title: 'Tech Consulting',
      desc: 'Strategic technology roadmaps and digital transformation advisory to align your IT investments with long-term business goals.'
    }
  ];
}
