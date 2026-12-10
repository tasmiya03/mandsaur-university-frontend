import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-fee-payment',
  standalone: true,
  imports: [NgFor],
  templateUrl: './fee-payment.component.html',
  styleUrls: ['../fees-structure/fees-structure.component.css','./fee-payment.component.css']
})
export class FeePaymentComponent {
  modes = [
    { icon: 'bi-phone', title: 'Online Payment', desc: 'UPI, debit / credit card or net banking through the MU payment portal.' },
    { icon: 'bi-bank', title: 'Bank Transfer', desc: 'NEFT / RTGS to the university account. Share the receipt with your System ID.' },
    { icon: 'bi-receipt', title: 'Demand Draft', desc: 'DD in favour of Mandsaur University, payable at Mandsaur.' }
  ];
}