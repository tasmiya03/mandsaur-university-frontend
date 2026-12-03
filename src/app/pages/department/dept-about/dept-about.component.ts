import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dept-about',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './dept-about.component.html',
  styleUrl: './dept-about.component.css'
})
export class DeptAboutComponent {
 stats = [
    { value: '15', label: 'Computer Laboratories' },
    { value: '5', label: 'Programmes (UG · PG · Ph.D.)' },
    { value: '10', label: 'Faculty Members' }
  ];
  gallery = [1, 2, 3];

 hodExpanded = false;

hod = {
  name: 'Dr. Nilesh Jain',
  role: 'Associate Professor, Department of Computer Science and Applications, Mandsaur University, Mandsaur (M.P.) 458001',
  email: 'nilesh.jain@meu.edu.in',
  mobile: '7869863569',
  photo: 'assets/img/hod.jpg',   // jaise 'assets/images/hod-nilesh-jain.jpg'
  initials: 'NJ',
  highlight: 'We aim to nurture competent IT professionals who can contribute effectively to the global technological landscape.',
  paragraphs: [
    'Welcome to the Department of Computer Applications.',
    'In today’s rapidly evolving digital era, the field of computer applications plays a crucial role in shaping innovation, industry, and society. Our department is committed to providing high-quality education and fostering technical excellence among students.',
    'We proudly offer programs such as BCA, MCA, BCA (Cloud Computing), BCA (System Administration & Cyber Security) and PhD. These courses are designed to equip students with strong theoretical foundations as well as practical skills aligned with current industry demands.',
    'Our focus is not only on academic learning but also on overall personality development, critical thinking, and problem-solving abilities. We encourage students to engage in hands-on projects, internships, workshops, and research activities to stay ahead in this competitive world.',
    'With dedicated faculty, modern infrastructure, and an industry-oriented curriculum, we aim to nurture competent IT professionals who can contribute effectively to the global technological landscape.',
    'I invite you to be a part of our department and embark on a journey of knowledge, innovation, and success.'
  ]
};
}
