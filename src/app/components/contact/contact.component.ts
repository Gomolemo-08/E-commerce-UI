import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    message: ''
  };

  submitted = false;

  onSubmit(): void {
    if (this.formData.name && this.formData.email && this.formData.message) {
      this.submitted = true;
      this.formData = { name: '', email: '', message: '' };
      setTimeout(() => (this.submitted = false), 5000);
    }
  }

  socials = [
    { icon: '🐦', platform: 'Twitter / X', handle: '@NovatechSA', url: '#' },
    { icon: '💼', platform: 'LinkedIn', handle: 'linkedin.com/company/novatech', url: '#' },
    { icon: '📸', platform: 'Instagram', handle: '@novatech.solutions', url: '#' },
    { icon: '📧', platform: 'Email', handle: 'hello@novatech.co.za', url: 'mailto:hello@novatech.co.za' },
    { icon: '📞', platform: 'Phone', handle: '+27 21 555 0100', url: 'tel:+27215550100' }
  ];
}
