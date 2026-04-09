import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface PaymentMethod {
  id: string;
  type: string;
  icon: string;
  last4: string;
  expiry: string;
  isDefault: boolean;
}

@Component({
  selector: 'app-payment-methods',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './payment-methods.component.html',
  styleUrls: ['./payment-methods.component.css']
})
export class PaymentMethodsComponent {
  userInfo = { fullName: 'sahaj thummar', email: 'sahaj@gmail.com' };
  paymentMethods: PaymentMethod[] = [
    {
      id: '1',
      type: 'Visa',
      icon: 'payment-method-visa.svg',
      last4: '4242',
      expiry: '12/27',
      isDefault: true
    },
    {
      id: '2',
      type: 'Mastercard',
      icon: 'payment-method-mastercard.svg',
      last4: '5105',
      expiry: '09/28',
      isDefault: false
    },
    {
      id: '3',
      type: 'American Express',
      icon: 'payment-method-visa.svg',
      last4: '3700',
      expiry: '11/26',
      isDefault: false
    },
    {
      id: '4',
      type: 'PayPal',
      icon: 'payment-method-paypal.svg',
      last4: 'paypal@me.com',
      expiry: '',
      isDefault: false
    },
    {
      id: '5',
      type: 'Stripe',
      icon: 'payment-method-stripe.svg',
      last4: 'stripe',
      expiry: '',
      isDefault: false
    },
    {
      id: '6',
      type: 'Bitcoin',
      icon: 'payment-method-bitcoin.svg',
      last4: 'bc1q',
      expiry: '',
      isDefault: false
    }
  ];

  setDefault(id: string) {
    this.paymentMethods = this.paymentMethods.map(method => ({
      ...method,
      isDefault: method.id === id
    }));
  }

  deleteMethod(id: string) {
    this.paymentMethods = this.paymentMethods.filter(m => m.id !== id);
  }

  trackByFn(index: number, item: PaymentMethod): string {
    return item.id;
  }
}
