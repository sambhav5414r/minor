import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [],
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.css',
})
export class PaymentComponent {
  @Output() cardNumber = new EventEmitter<string>();
  @Output() cardHolder = new EventEmitter<string>();
  @Output() expirationDate = new EventEmitter<string>();
  @Output() cvv = new EventEmitter<string>();

  cardNumberError: string = '';
  cardHolderError: string = '';
  expirationDateError: string = '';
  cvvError: string = '';

  setCardNumber(e: any) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    
    if (value.length > 0 && value.length < 16) {
      this.cardNumberError = 'Card number must be 16 digits';
    } else {
      this.cardNumberError = '';
    }
    
    e.target.value = value;
    this.cardNumber.emit(value);
  }

  setCardHolder(e: any) {
    let value = e.target.value.replace(/[^a-zA-Z\s]/g, '');
    e.target.value = value;
    this.cardHolder.emit(value);
  }

  setExpirationDate(e: any, isMonth: boolean) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 2) value = value.slice(0, 2);
    e.target.value = value;
    
    this.validateExpiration();
  }

  validateExpiration() {
    const monthInput = document.getElementById('expMonth') as HTMLInputElement;
    const yearInput = document.getElementById('expYear') as HTMLInputElement;
    const month = monthInput?.value || '';
    const year = yearInput?.value || '';
    
    if (month.length === 2 && year.length === 2) {
      const monthNum = parseInt(month);
      const yearNum = parseInt(year);
      const now = new Date();
      const currentYear = now.getFullYear() % 100;
      const currentMonth = now.getMonth() + 1;
      
      if (monthNum < 1 || monthNum > 12) {
        this.expirationDateError = 'Invalid month';
      } else if (yearNum < currentYear || (yearNum === currentYear && monthNum < currentMonth)) {
        this.expirationDateError = 'Card expired';
      } else {
        this.expirationDateError = '';
      }
      this.expirationDate.emit(month + '/' + year);
    } else {
      this.expirationDateError = '';
      this.expirationDate.emit('');
    }
  }

  setCvv(e: any) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    
    if (value.length > 0 && value.length < 3) {
      this.cvvError = 'CVV must be 3-4 digits';
    } else {
      this.cvvError = '';
    }
    
    e.target.value = value;
    this.cvv.emit(value);
  }
}