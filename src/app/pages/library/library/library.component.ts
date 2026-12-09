import { Component } from '@angular/core';
import { LibraryBannerComponent } from '../library-banner/library-banner.component';
import { LibraryStatsComponent } from '../library-stats/library-stats.component';
import { LibraryAboutComponent } from '../library-about/library-about.component';
import { LibrarySubjectsComponent } from '../library-subjects/library-subjects.component';
import { LibraryFacilitiesComponent } from '../library-facilities/library-facilities.component';
import { LibraryQuoteComponent } from '../library-quote/library-quote.component';
import { NewsletterSectionComponent } from '../../../components/newsletter-section/newsletter-section.component';
@Component({
  selector: 'app-library',
  imports: [LibraryBannerComponent,LibraryStatsComponent,
    LibraryAboutComponent,LibrarySubjectsComponent,LibraryFacilitiesComponent,LibraryQuoteComponent,NewsletterSectionComponent
  ],
  templateUrl: './library.component.html',
  styleUrl: './library.component.css'
})
export class LibraryComponent {

}
