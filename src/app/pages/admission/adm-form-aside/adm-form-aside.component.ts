import { Component } from '@angular/core';
import { ADMISSION } from '../shared/admission.config';
@Component({
  selector: 'app-adm-form-aside',
  imports: [],
  templateUrl: './adm-form-aside.component.html',
  styleUrl: './adm-form-aside.component.css'
})
export class AdmFormAsideComponent {
 cfg = ADMISSION;

}
