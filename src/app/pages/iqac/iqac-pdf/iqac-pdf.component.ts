import { Component, Input } from '@angular/core';

/** Used by both PDF tabs: Composition of Quality Circle PDF, Quality Policy of the IQAC PDF */
@Component({
  selector: 'app-iqac-pdf',
  standalone: true,
  templateUrl: './iqac-pdf.component.html',
  styleUrls: ['../iqac/iqac.component.css', './iqac-pdf.component.css']
})
export class IqacPdfComponent {
  @Input() doc: { title: string; url: string } = { title: '', url: '#' };
} 