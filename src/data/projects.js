import schoolCompetitionFallback from '../assets/images/school-competition.jpg';
import schoolStoreFallback from '../assets/images/school-store.jpg';
import studentManagementFallback from '../assets/images/student-management.jpg';
import nimalanGroupsFallback from '../assets/images/nimalan-groups.jpg';
import hotelNeelakandanFallback from '../assets/images/hotel-neelakandan.jpg';
import zionSafetyFallback from '../assets/images/zion-safety.jpg';
import tamilNaduFireSafetyFallback from '../assets/images/tamil-nadu-fire-safety.jpg';
import schoolOnlineExamFallback from '../assets/images/school-online-exam.jpg';
import paisavestFallback from '../assets/images/paisavest.jpg';

// Automatically load screenshots from src/assets/projects/<slug-or-folder>/ first
// (as requested for project detail pages), and fall back to existing folders in src/assets/images/<folder>/.
const projectFolderModules = import.meta.glob(
  '../assets/projects/*/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP,AVIF}',
  { eager: true, import: 'default' }
);

const legacyImageFolderModules = import.meta.glob(
  '../assets/images/*/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP,AVIF}',
  { eager: true, import: 'default' }
);

function formatScreenshotLabel(filename) {
  return filename
    .replace(/\.[^/.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function getCoverPriority(filename) {
  const lower = filename.toLowerCase();
  if (lower.includes('admin-dashboard') || lower === 'dashboard.png' || lower.includes('dashboard')) {
    return 0;
  }
  if (lower.includes('participant-count')) return 1;
  if (lower.includes('online-exam-login')) return 2;
  if (lower.includes('mark-entry')) return 3;
  return 10;
}

function groupModulesByFolder(modules, pattern) {
  const grouped = {};
  Object.entries(modules).forEach(([path, src]) => {
    const match = path.match(pattern);
    if (!match) return;
    const [, folder, filename] = match;
    if (!grouped[folder]) grouped[folder] = [];
    grouped[folder].push({
      src,
      filename,
      label: formatScreenshotLabel(filename),
    });
  });

  // Sort each folder so dashboards/main views appear first, then alphabetically
  Object.values(grouped).forEach((list) => {
    list.sort((a, b) => {
      const diff = getCoverPriority(a.filename) - getCoverPriority(b.filename);
      if (diff !== 0) return diff;
      return a.filename.localeCompare(b.filename);
    });
  });

  return grouped;
}

const projectScreenshotsByFolder = groupModulesByFolder(
  projectFolderModules,
  /\.\.\/assets\/projects\/([^/]+)\/([^/]+)$/
);

const legacyImagesByFolder = groupModulesByFolder(
  legacyImageFolderModules,
  /\.\.\/assets\/images\/([^/]+)\/([^/]+)$/
);

function resolveProjectMedia(slug, folder, fallbackImage, title) {
  const newFolderImages =
    projectScreenshotsByFolder[slug] || projectScreenshotsByFolder[folder];
  if (newFolderImages && newFolderImages.length > 0) {
    return {
      image: fallbackImage,
      images: newFolderImages,
      hasRealScreenshots: true,
    };
  }

  const legacyFolderImages =
    legacyImagesByFolder[folder] || legacyImagesByFolder[slug];
  if (legacyFolderImages && legacyFolderImages.length > 0) {
    return {
      image: fallbackImage,
      images: legacyFolderImages,
      hasRealScreenshots: true,
    };
  }

  return {
    image: fallbackImage,
    images: [{ src: fallbackImage, filename: 'preview.jpg', label: `${title} Preview` }],
    hasRealScreenshots: false,
  };
}

const rawProjects = [
  {
    id: 'school-competition',
    index: '01',
    folder: 'school_competition',
    fallbackImage: schoolCompetitionFallback,
    title: 'School Competition Management System',
    category: 'Event Platform',
    filterTag: 'Core PHP',
    description:
      'Online school competition platform with event registration, payment tracking, admin approval, result processing and certificate generation.',
    highlights: [
      'Built using Core PHP and MySQL for backend processing, with AJAX, JavaScript, and jQuery for dynamic interactions.',
      'Developed online registration, payment tracking, and admin approval workflow.',
      'Automated result processing and certificate generation.',
      'Managed 30+ events with 1000+ participants annually.',
    ],
    technologies: ['Core PHP', 'MySQL', 'AJAX', 'JavaScript', 'jQuery'],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'school-store',
    index: '02',
    folder: 'school_store',
    fallbackImage: schoolStoreFallback,
    title: 'School Store Management System',
    category: 'Inventory & Sales',
    filterTag: 'Core PHP',
    description:
      'Inventory and sales management system with stock tracking, purchases, barcode search, low-stock alerts and reporting dashboards.',
    highlights: [
      'Developed with Core PHP and MySQL, enhanced with AJAX, JavaScript, and jQuery for real-time operations.',
      'Built inventory, purchase, and sales management modules.',
      'Implemented automatic stock deduction and low-stock alerts.',
      'Added barcode search and reporting dashboards to reduce stock mismatch issues.',
    ],
    technologies: ['Core PHP', 'MySQL', 'AJAX', 'JavaScript', 'jQuery'],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'student-management',
    index: '03',
    folder: 'student_management',
    fallbackImage: studentManagementFallback,
    title: 'Student Management System',
    category: 'Academic Portal',
    filterTag: 'Core PHP',
    description:
      'Student management application with role-based login, student registration, CRUD operations, pagination, search filters and report generation.',
    highlights: [
      'Implemented role-based login, student management, and report generation modules.',
      'Built secure CRUD operations with server-side and client-side validation.',
      'Integrated pagination, search filters, and data export features.',
      'Reduced paperwork and improved data accuracy for 500+ students.',
    ],
    technologies: ['Core PHP', 'MySQL', 'AJAX', 'JavaScript', 'jQuery'],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'nimalan-groups',
    index: '04',
    folder: 'nimalan_groups',
    fallbackImage: nimalanGroupsFallback,
    title: 'Nimalan Groups',
    category: 'Investment Platform',
    filterTag: 'Core PHP',
    description:
      'Investment and package registration platform with referral management, activation code verification, commission calculations and analytics reports.',
    highlights: [
      'Built investment registration and referral management workflows using Core PHP & MySQL.',
      'Integrated activation code verification and real-time AJAX reporting modules.',
      'Generated customer, commission, and investment analytics reports.',
    ],
    technologies: ['Core PHP', 'MySQL', 'AJAX', 'JavaScript', 'jQuery'],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'hotel-neelakandan',
    index: '05',
    folder: 'hotel_neelakandan',
    fallbackImage: hotelNeelakandanFallback,
    title: 'Hotel Neelakandan',
    category: 'Hospitality Inventory',
    filterTag: 'Core PHP',
    description:
      'Hotel stock and issue management system with stock entry, consumption monitoring and daily/monthly reporting.',
    highlights: [
      'Developed stock entry, issue tracking, and consumption monitoring modules.',
      'Designed admin dashboard with daily and monthly inventory reports.',
      'Reduced stock wastage and improved inventory control accuracy.',
    ],
    technologies: ['Core PHP', 'MySQL', 'AJAX', 'JavaScript', 'jQuery'],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'zion-safety-solutions',
    index: '06',
    folder: 'zion_safety',
    fallbackImage: zionSafetyFallback,
    title: 'Zion Safety Solutions',
    category: 'Sales & Invoicing',
    filterTag: 'Core PHP',
    description:
      'Sales and service management platform with category management, GST invoice generation, approval workflow and certificate generation.',
    highlights: [
      'Developed master modules for category, item, and service management.',
      'Built sales entry and GST invoice generation with automatic tax calculation.',
      'Created invoice approval workflow prior to issuing documents.',
      'Automated certificate generation for completed sales and services.',
    ],
    technologies: ['Core PHP', 'MySQL', 'AJAX', 'JavaScript', 'jQuery'],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'tamil-nadu-fire-safety',
    index: '07',
    folder: 'tamilnadu_fire',
    fallbackImage: tamilNaduFireSafetyFallback,
    title: 'Tamil Nadu Fire & Safety',
    category: 'Training System',
    filterTag: 'Core PHP',
    description:
      'Training management system with course registration, subject management, mark entry, marksheet generation and certificates.',
    highlights: [
      'Developed course and subject master modules with dynamic subject assignment.',
      'Built student registration, enrollment, and per-subject mark entry workflows.',
      'Implemented one-click marksheet and certificate generation.',
    ],
    technologies: ['Core PHP', 'MySQL', 'AJAX', 'JavaScript', 'jQuery'],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'school-online-exam',
    index: '08',
    folder: 'online_exam',
    fallbackImage: schoolOnlineExamFallback,
    title: 'School Online Exam System',
    category: 'Assessment Portal',
    filterTag: 'Core PHP',
    description:
      'Online examination platform with question management, teacher login, automatic mark calculation, exam timers and student exam submission.',
    highlights: [
      'Built exam scheduling, subject assignment, and question approval workflows.',
      'Implemented teacher login for question editing and marksheet printing.',
      'Developed student exam portal showing only subjects assigned to the exam date.',
      'Added live running exam timer, automatic mark calculation, and submission.',
    ],
    technologies: ['Core PHP', 'MySQL', 'AJAX', 'JavaScript', 'jQuery'],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'paisavest',
    index: '09',
    folder: 'paisavest',
    fallbackImage: paisavestFallback,
    title: 'Paisavest',
    category: 'MERN Stack Platform',
    filterTag: 'MERN Stack',
    description:
      'Full-stack investment and package registration platform with referral management, activation code verification, analytics and REST APIs.',
    highlights: [
      'Built end-to-end using MongoDB, Express.js, React.js, and Node.js.',
      'Developed investment registration, referral management, and activation code verification.',
      'Generated customer, commission, and investment analytics reports.',
      'Designed REST APIs with Express.js backed by MongoDB schemas.',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    liveUrl: null,
    githubUrl: null,
  },
];

export const projects = rawProjects.map(({ folder, fallbackImage, ...rest }) => ({
  ...rest,
  slug: rest.id,
  role: rest.role || 'Full Stack Developer',
  ...resolveProjectMedia(rest.id, folder, fallbackImage, rest.title),
}));
