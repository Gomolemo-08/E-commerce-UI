import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'NovaSuite CRM',
      emoji: '📊',
      image: 'assets/images/product-crm.svg',
      price: 2999,
      shortDesc: 'Customer relationship management built for growing teams.',
      fullDesc: 'NovaSuite CRM is a comprehensive customer relationship management platform designed for teams of all sizes. Features include pipeline management, automated follow-ups, email integration, real-time analytics, and AI-powered lead scoring. Seamlessly integrates with Slack, HubSpot, and Salesforce. Includes 99.9% uptime SLA and 24/7 support.'
    },
    {
      id: 2,
      name: 'CloudGuard Security',
      emoji: '🛡️',
      image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&q=80',
      price: 4499,
      shortDesc: 'Enterprise-grade cybersecurity monitoring and response.',
      fullDesc: 'CloudGuard Security provides 24/7 threat detection, real-time incident response, and comprehensive compliance reporting for cloud and on-premise infrastructure. Includes automated vulnerability scanning, firewall management, SOC integration, and regulatory compliance dashboards for GDPR, POPIA, and ISO 27001.'
    },
    {
      id: 3,
      name: 'DataPulse Analytics',
      emoji: '📈',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
      price: 1999,
      shortDesc: 'Real-time business intelligence and data visualisation.',
      fullDesc: 'DataPulse Analytics transforms your raw data into beautiful, actionable dashboards in minutes. Connect to 150+ data sources including SQL databases, Google Analytics, Shopify, and REST APIs. Features drag-and-drop dashboard builder, scheduled reports, anomaly detection, and embedded analytics for your own applications.'
    },
    {
      id: 4,
      name: 'AutoFlow AI',
      emoji: '🤖',
      image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80',
      price: 3499,
      shortDesc: 'Intelligent workflow automation powered by machine learning.',
      fullDesc: 'AutoFlow AI lets your team automate complex business processes without writing code. Our visual workflow builder combined with AI decision nodes can process thousands of tasks per hour. Common use cases include invoice processing, HR onboarding, customer support triage, and supply chain management.'
    },
    {
      id: 5,
      name: 'DevLaunch Platform',
      emoji: '🚀',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80',
      price: 5999,
      shortDesc: 'Full-stack developer platform for rapid application delivery.',
      fullDesc: 'DevLaunch is a complete developer experience platform covering CI/CD pipelines, containerised environments, feature flags, and A/B testing — all in one interface. Built on Kubernetes with built-in observability, it reduces deployment time by up to 70%.'
    },
    {
      id: 6,
      name: 'CommsLink Unified',
      emoji: '💬',
      image: 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=600&q=80',
      price: 1499,
      shortDesc: 'Unified communications: chat, video, and voice in one app.',
      fullDesc: 'CommsLink Unified brings your team\'s communication into a single, beautiful workspace. HD video conferencing for up to 500 participants, persistent team messaging, file collaboration, and smart meeting summaries powered by AI. Works across web, iOS, and Android. End-to-end encrypted.'
    }
  ];

  getAll(): Product[] {
    return this.products;
  }

  getById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }
}
