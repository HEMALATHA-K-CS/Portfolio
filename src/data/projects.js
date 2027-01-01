import elvora from '../assets/projects/elvora.svg'
import lifeflow from '../assets/projects/lifeflow.svg'
import exam from '../assets/projects/exam.svg'
import goway from '../assets/projects/goway.svg'

// repoUrl: paste the repository link. While empty, the button opens your GitHub profile.
// liveUrl: the "Live demo" button appears only when this is filled in.
export const projects = [
  {
    id: 'elvora',
    title: 'ELVORA',
    subtitle: 'Cloud-Based Hospital Appointment Management System',
    overview: "ELVORA brings hospital appointment booking into one cloud-based platform, with separate roles for patients, doctors and admins.",
    problem: "Booking an appointment depends on knowing when a doctor is available. The platform connects availability with booking.",
    features: ["Patient, doctor and admin roles", "Doctor availability", "Appointment booking"],
    tech: ['React.js', 'Java Spring Boot', 'Supabase', 'PostgreSQL', 'Docker'],
    points: [
      'Developed a cloud-based hospital appointment management platform with patient, doctor and admin roles.',
      'Implemented doctor availability and appointment booking functionalities.'
    ],
    image: elvora,
    repoUrl: '',
    liveUrl: ''
  },
  {
    id: 'lifeflow',
    title: 'LIFEFlow',
    subtitle: 'Blood Bank Management System',
    overview: "LIFEFlow is a web application for a blood bank to manage its donors and the requests that come from recipients.",
    problem: "Donor details and blood requests need to be organised so that each request can be followed and handled.",
    features: ["Donor management", "Recipient request management", "Blood request handling workflow"],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'HTML', 'CSS'],
    points: [
      'Developed a web application for managing blood donors and recipient requests.',
      'Implemented donor management and blood request handling workflows.'
    ],
    image: lifeflow,
    repoUrl: '',
    liveUrl: ''
  },
  {
    id: 'exam',
    title: 'Exam Hall Seat Allocation System',
    subtitle: 'Automated exam hall seating',
    overview: "This web application automates the seating of students in exam halls, arranging seats department by department.",
    problem: "Preparing seating plans by hand takes time and is easy to get wrong. Automating the allocation addresses this.",
    features: ["Automated student seat allocation", "Exam hall seating", "Department-based arrangement"],
    tech: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
    points: [
      'Developed a web-based application to automate exam hall seating and student seat allocation.',
      'Implemented department-based seating arrangements.'
    ],
    image: exam,
    repoUrl: '',
    liveUrl: ''
  },
  {
    id: 'goway',
    title: 'GO-WAY',
    subtitle: 'College Bus Management System',
    overview: "GO-WAY is a college bus management application where access depends on the user's role.",
    problem: "Colleges need a record of students using the bus. QR-based check-in and check-out is the approach used here.",
    features: ["Role-based access", "QR-based student check-in", "QR-based student check-out"],
    tech: ['JavaScript', 'Node.js', 'MongoDB'],
    points: [
      'Developed a college bus management application with role-based access.',
      'Worked on QR-based student check-in and check-out functionality.'
    ],
    image: goway,
    repoUrl: '',
    liveUrl: ''
  }
]
