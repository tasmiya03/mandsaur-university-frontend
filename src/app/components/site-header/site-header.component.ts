import { Component, HostListener, HostBinding  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TopBarComponent } from '../top-bar/top-bar.component';
import { MegaMenuComponent, MenuItem } from '../mega-menu/mega-menu.component';

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [CommonModule, RouterLink, TopBarComponent, MegaMenuComponent],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.css'
}
)
export class SiteHeaderComponent {
    @HostBinding('class.scrolled') scrolled = false;

  @HostListener('window:scroll')
  onWindowScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;

    // hysteresis: top bar collapse hone par layout hilne se flicker na ho
    if (!this.scrolled && y > 80) {
      this.scrolled = true;
    } else if (this.scrolled && y < 10) {
      this.scrolled = false;
    }
  }
  activeMenu = ' '; mobileOpen = false; searchOpen = false; darkMode = false;
  menus: MenuItem[] = [

    {
      label: 'Home',
      path: '/'
    },

    {
      label: 'About Us',
      columns: [
        {
          heading: 'ABOUT UNIVERSITY',
          links: [
            {
              label: 'About MU',
              path: '/about'
            },
            {
              label: 'Vision and Mission',
              path: '/about/vision-mission'
            },
            {
              label: 'Chancellor Message',
              path: '/about/chancellor-message'
            },
            {
              label: 'VC Message',
              path: '/about/vc-message'
            },
            {
              label: 'Academic Dean Message',
              path: '/about/academic-dean-message'
            },
            {
              label: 'Governing Body / Advisory Board',
              path: '/about/governing-body'
            },
            {
              label: 'University Info',
              path: '/academics/university-info',
              children: [
                {
                  label: 'MU Annual Report',
                  path: '/academics/university-info',
                  children: [
                    {
                      label: '2024-2025',
                      path: '/assets/pdfs/MU-Annual-Report-2024-2025.pdf'
                    },
                    {
                      label: '2023-2024',
                      path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                    },
                    {
                      label: '2022-2023',
                      path: '/assets/pdfs/MU-Annual-Report-2022-2023.pdf'
                    }
                  ]

                },
                {
                  label: 'Notification of Ombudsperson',
                  path: '/academics/engineering-departments'
                },
                {
                  label: 'University Officers Contact Details',
                  path: '/academics/engineering-departments'
                },
                {
                  label: 'Regulatory Approvals',
                  path: '/academics/university-info',

                  children: [
                    {
                      label: 'UGC',
                      children: [
                        {
                          label: 'UGF 2(f) Latter',
                          path: '/assets/pdfs/MU-Annual-Report-2024-2025.pdf'
                        },
                        {
                          label: 'UGF 2(f) Latter',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                        {
                          label: 'Approval Letter',
                          path: '/assets/pdfs/MU-Annual-Report-2022-2023.pdf'
                        },
                        {
                          label: 'UGC Visit Report',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                        {
                          label: 'UGC Inspection',
                          children: [
                            {
                              label: 'UGC Form',
                              path: '/assets/pdfs/MU-Annual-Report-2024-2025.pdf'
                            },
                            {
                              label: 'UGC Inspection',
                              path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                            },
                          ]
                        }
                      ]
                    },
                    {
                      label: 'AIU Membership',
                      path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                    },
                    {
                      label: 'MPPURC, Bhopal',
                      children: [
                        {
                          label: 'LOI Mandsaur University',
                          path: '/assets/pdfs/MU-Annual-Report-2024-2025.pdf'
                        },
                        {
                          label: 'Constituent Unit Letter',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                        {
                          label: 'Gazette Notification',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                      ]
                    },
                    {
                      label: 'AISHE',
                      children: [
                        {
                          label: '2023-24 AISHE',
                          path: '/assets/pdfs/MU-Annual-Report-2024-2025.pdf'
                        },
                        {
                          label: '2022-23 AISHE',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                        {
                          label: '2021-22 AISHE',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                        {
                          label: '2020-21 AISHE',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                        {
                          label: '2019-20 AISHE',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                        {
                          label: '2018-19 AISHE',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                        {
                          label: '2017-18 AISHE',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                        {
                          label: '2016-17 AISHE',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                      ]
                    },
                    {
                      label: 'PCI',
                      children: [
                        {
                          label: 'BRNCOP Decision Letter 2023-24',
                          path: '/assets/pdfs/MU-Annual-Report-2024-2025.pdf'
                        },
                        {
                          label: 'MIP Decision Letter 2023-24',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                        {
                          label: 'BRNCOP PCI APPROVAL 2020-2023',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },

                        {
                          label: 'PCI APPROVAL 2020-21-2021-22-2022-23',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                        {
                          label: 'PCI APPRAVAL 2016-17-2017-18-2018-19-2019-2020',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                      ]
                    },
                    {
                      label: 'NCTE',
                      children: [
                        {
                          label: 'Approval B.Ed. Court order 2022-23',
                          path: '/assets/pdfs/MU-Annual-Report-2024-2025.pdf'
                        },
                        {
                          label: 'Approval B.S.Ed. Court Order 2022-23',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                        {
                          label: 'NCTE Restoration order for B.P.Ed',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                      ]
                    },
                    {
                      label: 'NCISM',
                      children: [
                        {
                          label: 'BAMS approval 2024-25',
                          path: '/assets/pdfs/MU-Annual-Report-2024-2025.pdf'
                        },
                        {
                          label: 'BAMS approval 2023-24',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                        {
                          label: 'BAMS approval 2022-23',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                        {
                          label: 'BAMS approval 2021-22',
                          path: '/assets/pdfs/MU-Annual-Report-2024-2025.pdf'
                        },
                        {
                          label: 'BAMS approval 2020-21',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                        {
                          label: 'BAMS approval 2019-20',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                        {
                          label: 'BAMS approval 2018-19',
                          path: '/assets/pdfs/MU-Annual-Report-2024-2025.pdf'
                        },
                        {
                          label: 'BAMS approval 2017-18',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                        {
                          label: 'BAMS approval 2016-17',
                          path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                        },
                      ]
                    },
                    {
                      label: 'Nursing',
                      children: [
                        {
                          label: 'MPNRC Affiliation 2025-26',
                          path: '/assets/pdfs/MU-Annual-Report-2024-2025.pdf'
                        },
                      ]
                    }
                  ]
                },
                {
                  label: 'Ordinance',
                  path: '/academics/engineering-departments'
                },
                {
                  label: 'Committee Cell',
                  path: '/academics/engineering-departments'
                },

              ]
            },
            {
              label: 'Policies',
              children: [
                {
                  label: 'IIC Booklet',
                  path: '/assets/pdfs/MU-Annual-Report-2024-2025.pdf'
                },
                {
                  label: 'Internship Policy Booklet',
                  path: '/assets/pdfs/MU-Annual-Report-2023-2024.pdf'
                },
                {
                  label: 'Mentoring Importance Booklet',
                  path: '/assets/pdfs/MU-Annual-Report-2022-2023.pdf'
                },
                {
                  label: 'Research & Development Policy',
                  path: '/assets/pdfs/MU-Annual-Report-2022-2023.pdf'
                },
                {
                  label: 'SOP for Educational & Industrial Visit 2026',
                  path: '/assets/pdfs/MU-Annual-Report-2022-2023.pdf'
                },
                {
                  label: 'Student Handbook',
                  path: '/assets/pdfs/MU-Annual-Report-2022-2023.pdf'
                },
                {
                  label: 'Service Hanbook',
                  path: '/assets/pdfs/MU-Annual-Report-2022-2023.pdf'
                }


              ]
            },
          ]
        }
      ]
    },

    {
      label: 'Academics',
      columns: [
        {
          heading: 'FACULTIES & DEPARTMENTS',
          links: [
            {
              label: 'FACULTIES & DEPARTMENTS',
              path: 'department',
              children: [
                {
                  label: 'Faculty of Engineering & Technology',
                  path: 'department',
                  children: [
                    {
                      label: 'Department of Computer Science and Engineering',
                      path: 'department'
                    },
                    {
                      label: 'Department of Electrical and Electronics Engineering',
                      path: '/academics/engineering-departments'
                    },

                  ]
                },
                {
                  label: 'Faculty of Computer Science and Application',
                  path: '/academics/engineering-departments'
                },
                {
                  label: 'Faculty of Business Administration & Commerce',
                  path: '/academics/business-commerce'
                },
                {
                  label: 'Faculty of Life Sciences',
                  path: '/academics/life-sciences',
                  children: [
                    {
                      label: 'Department of Life Sciences',
                      path: '/academics/computer-science'
                    },
                    {
                      label: 'Department of Forensic Science',
                      path: '/academics/engineering-departments'
                    },

                  ],
                },
                {
                  label: 'Faculty of Agriculture Sciences',
                  path: '/academics/agriculture'
                },
                {
                  label: 'Faculty of Pharmacy',
                  path: '/academics/pharmacy',
                  children: [
                    {
                      label: 'MIP',
                      path: '/academics/computer-science'
                    },
                    {
                      label: 'BRNCOP',
                      path: '/academics/engineering-departments'
                    },

                  ],
                },
                {
                  label: 'Faculty of Nursing',
                  path: '/academics/nursing'
                },
                {
                  label: 'Faculty of Education',
                  path: '/academics/education'
                },
                {
                  label: 'Mandsaur Institute of Physical Education',
                  path: '/academics/physical-education'
                },
                {
                  label: 'Faculty of Art & Social Science',
                  path: '/academics/arts-social-science',
                  children: [
                    {
                      label: 'Department of Journalism and Mass Communication',
                      path: '/academics/computer-science'
                    },
                    {
                      label: 'Department of Fashion Design',
                      path: '/academics/engineering-departments'
                    },
                    {
                      label: 'Department of English & Communication Skills',
                      path: '/academics/engineering-departments'
                    },

                  ],
                },
                {
                  label: 'Faculty of Library & Information Sciences',
                  path: '/academics/library-information-sciences'
                },
                {
                  label: 'Faculty of Ayurveda',
                  path: '/academics/law'
                },
              ]
            },

          ]
        }
      ]
    },

    {
      label: 'Admissions',
      columns: [
        {
          heading: 'ADMISSIONS',
          links: [
            { label: 'Admission Procedure', path: 'admission/admission-procedure' },
            { label: 'Application Form', path: 'admission/application-form' },
            { label: 'Eligibility & Entrance Exams', path: '/admissions/eligibility' },
            { label: 'Scholarships & Financial Aid', path: '/admissions/scholarships' },
            { label: 'Fees', path: '/admissions/fees-structure' },
            { label: 'Admission Schedule', path: '/admissions/schedule' },
            { label: 'Cancellation Policy', path: '/admissions/cancellation-policy' },
            // { label: 'Admission CTA', path: '/admissions/apply' }
          ]
        }
      ]
    },

    {
      label: 'Life at MU',
      path: '/life-at-mu',
      columns: [
        {
          heading: 'CAMPUS LIFE',
          links: [
            {
              label: 'Events', path: '/life/events',
              children: [
                {
                  label: 'Spandan',
                  path: '/life-at-mu'
                },
                {
                  label: 'Maharass',
                  path: '/academics/engineering-departments'
                },
                {
                  label: 'Rivalry',
                  path: '/academics/engineering-departments'
                },
                {
                  label: 'Freshers',
                  path: '/academics/engineering-departments'
                },

              ],

            },
            { label: 'Central Library', path: '/life/library' },
            { label: 'Hostel', path: '/life/hostel' },
            { label: 'Sports', path: '/life/sports' },
            { label: 'Mess / Canteen', path: '/life/mess-canteen' },
            { label: 'In the Media', path: '/life/media' },
            { label: 'Newsletter', path: '/life/newsletter' }
          ]
        },
        // }
      ]
    },

    {
      label: 'Placements',
      path: 'placements',
      // columns: [
      //   {
      //     heading: 'PLACEMENTS',
      //     links: [
      //       { label: 'Placement Statistics', path: '/placements/statistics' },
      //       { label: 'Average & Highest Package', path: '/placements/packages' },
      //       { label: 'Student Testimonials', path: '/placements/testimonials' },
      //       { label: 'Recruiter Logos', path: '/placements/recruiters' }
      //     ]
      //   }
      // ]
    },

    {
      label: 'Research & Innovation',
      columns: [
        {
          heading: 'RESEARCH',
          links: [
            {
              label: 'Research Achievements', path: '/research/achievements',
              children: [
                { label: 'Patents', path: '/research/scholars' },
                { label: 'Book Publications', path: '/research/book-publications' },
                { label: 'Paper Published', path: '/research/paper-publications' }

              ],
            },
            { label: 'Ph.D. Programs', path: '/research/phd-programs' },
            { label: 'Research Facilities', path: '/research/facilities' },
          ]
        }
      ]
    }

  ];

  toggleMenu(label: string) { this.activeMenu = this.activeMenu === label ? '' : label; } openMenu(label: string) { this.activeMenu = label; } closeMenu() { this.activeMenu = ''; }
  toggleTheme() { this.darkMode = !this.darkMode; document.body.classList.toggle('dark-site', this.darkMode); }
  @HostListener('document:keydown.escape') onEscape() { this.closeMenu(); this.searchOpen = false; }
}
