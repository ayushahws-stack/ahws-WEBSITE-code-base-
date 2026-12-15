import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import './Gallery.css'
import PageBanner from '../components/PageBanner'

// ─── REAL EVENT PHOTOS ─────────────────────────────────────────────────────
// All paths are relative to /public — served as static assets by Vite.
// Folder names use URL-encoding for spaces and special chars.

const photoCategories = ['All', 'Awards & Recognition', 'Festivals & Culture', 'Sports', 'School Events', 'Community & Outreach', 'Workshops']

const photos = [
  // ── Awards & Recognition ─────────────────────────────────────────────
  {
    id: 1,
    title: 'Saina Nehwal at AHWS Mega Competitions 2024',
    category: 'Awards & Recognition',
    date: '2024',
    folder: 'Saina Nehwal and Bajrang Poonia',
    images: [
'KUND1890.jpeg',
      'KUND1891.jpeg',
      'rosy mam 2025.jpeg',
    ],
  },
  {
    id: 2,
    title: 'Solar Energy Powered School Award 2025',
    category: 'Awards & Recognition',
    date: 'November 20, 2025',
    folder: 'Solar Energy Powered School Award 2025',
    images: [
'081e6c19-4d56-4f1d-9ccf-50dda8f3d28b.jpeg',
      '4043249e-44a8-4295-9870-7849253df924.jpeg',
      '7dff1aaf-1e04-4971-9dae-0c38bf767dfc.jpeg',
    ],
  },
  {
    id: 3,
    title: 'Times Education Icons 2025 North Award',
    category: 'Awards & Recognition',
    date: 'November 2025',
    folder: 'Times Education Icons 2025 North Award',
    images: [
'3f59e0f8-26b1-4a09-8c56-3fd6b30ef4e0.jpeg',
      'WhatsApp Image 2025-11-01 at 8.06.42 AM.jpeg',
    ],
  },
  {
    id: 4,
    title: 'Meet with Hon\'ble Dy. CM Mr. Pravesh Verma Ji',
    category: 'Awards & Recognition',
    date: 'September 11, 2025',
    folder: "Meet with Hon’ble Dy. CM Mr. Pravesh Verma Ji (11-09-2025)",
    images: [
'WhatsApp Image 2025-09-11 at 7.24.32 PM (1).jpeg',
      'WhatsApp Image 2025-09-11 at 7.24.32 PM.jpeg',
    ],
  },
  {
    id: 5,
    title: 'Meet with Environment Minister Mr. Manjinder Singh Sirsa Ji',
    category: 'Awards & Recognition',
    date: 'September 15, 2025',
    folder: "Meet with Hon’ble Environment Minister Mr. Manjinder Singh Sirsa Ji (15-09-2025)",
    images: [
'3839dfa7-7664-40db-ba31-2ecb4448e3c4.jpeg',
      '490b0ee2-4465-4f58-9429-98737d95f4c1.jpeg',
      'ce21f9de-528b-4924-a76e-df41b3866097.jpeg',
    ],
  },
  {
    id: 55,
    title: 'Zonal Events Learner Champions & Achievers',
    category: 'Awards & Recognition',
    date: '2025–2026',
    folder: 'Kids Awards',
    images: [
      'Advik Chauhan Creative.png',
      'Chahat Sharma Creative.png',
      'Garv Khowal Creative.png',
      'Hanvika Dewan Creative.png',
      'Ishant Tomar Creative.png',
      'Kartik Sanwerriya Creative.png',
      'Mannat Creative.png',
      'Noman Mazhar Creative.png',
      'Saksham Sharma Creative.png',
    ],
  },

  // ── Festivals & Culture ───────────────────────────────────────────────
  {
    id: 6,
    title: 'Lohri Celebration',
    category: 'Festivals & Culture',
    date: 'January 13, 2026',
    folder: 'Lohri Celebration (13-01-2026)',
    images: [
'WhatsApp Image 2026-01-13 at 6.07.50 PM (1).jpeg',
      'WhatsApp Image 2026-01-13 at 6.07.50 PM.jpeg',
      'WhatsApp Image 2026-01-13 at 6.08.00 PM.jpeg',
    ],
  },
  {
    id: 7,
    title: 'Basant Panchami Celebration',
    category: 'Festivals & Culture',
    date: 'January 23, 2026',
    folder: 'Basant Panchi Celebration (23-01-2026)',
    images: [
'WhatsApp Image 2026-01-23 at 9.12.54 AM.jpeg',
      'WhatsApp Image 2026-01-23 at 9.12.55 AM (1).jpeg',
      'WhatsApp Image 2026-01-23 at 9.12.55 AM.jpeg',
    ],
  },
  {
    id: 8,
    title: 'Gurupurab Celebration',
    category: 'Festivals & Culture',
    date: 'November 4, 2025',
    folder: 'Gurupurab Celebration (04-11-2025)',
    images: [
'IMG_20251104_083911.jpeg',
      'IMG_20251104_084202.jpeg',
      'IMG_20251104_084757.jpeg',
    ],
  },
  {
    id: 9,
    title: '78th Death Anniversary of Mahatma Gandhi',
    category: 'Festivals & Culture',
    date: 'January 30, 2026',
    folder: '78th Death Anniversary of Mahatma Gandhi (30-01-2026)',
    images: [
'3b4a8640-a98f-4af3-ae2a-cad174533b32.jpeg',
      'WhatsApp Image 2026-01-30 at 6.05.11 PM.jpeg',
      'WhatsApp Image 2026-01-30 at 6.05.13 PM (1).jpeg',
    ],
  },
  {
    id: 10,
    title: 'Gandhi Jayanti Special Assembly',
    category: 'Festivals & Culture',
    date: 'September 29, 2025',
    folder: 'Gandhi Jayanti Special Assembly',
    images: [
'86a03033-48f9-43eb-9d2b-8d11d9daa388.jpg',
      'WhatsApp Image 2025-09-29 at 10.06.27 AM.jpeg',
      'WhatsApp Image 2025-09-29 at 12.21.17 PM (2).jpeg',
    ],
  },
  {
    id: 11,
    title: 'Shaheed Bhagat Singh Tribute',
    category: 'Festivals & Culture',
    date: 'September 28, 2025',
    folder: 'Shaheed Bhagat Singh (28-09-2025)',
    images: [
'WhatsApp Image 2025-09-28 at 2.21.58 PM (2).jpeg',
      'WhatsApp Image 2025-09-28 at 2.22.00 PM (1).jpeg',
      'WhatsApp Image 2025-09-28 at 2.22.01 PM (1).jpeg',
    ],
  },

  // ── Sports ────────────────────────────────────────────────────────────
  {
    id: 12,
    title: 'Sports Day – TEJAS 2026',
    category: 'Sports',
    date: 'February 17, 2026',
    folder: 'Sports Day (17-02-2026)',
    images: [
'IMG_20260217_101527.jpeg',
      'IMG_20260217_114341.jpeg',
      'IMG_20260217_115300.jpeg',
    ],
  },
  {
    id: 12.1,
    title: 'Basketball Arena & Sports Excellence',
    category: 'Sports',
    date: 'February 2026',
    folder: null,
    images: [
      'Basketball 1.jpeg',
      'Basketball 2.jpeg',
    ],
  },

  // ── School Events ─────────────────────────────────────────────────────
  {
    id: 12.5,
    title: 'Farewell of Class XII',
    category: 'School Events',
    date: 'February 4, 2026',
    folder: 'Farewell of XII (04-02-2026)',
    images: [
'IMG_5514.jpg',
      'IMG_5517.jpg',
      'IMG_5562.jpg',
    ],
  },
  {
    id: 13,
    title: 'Jungan Fest 2026',
    category: 'School Events',
    date: 'January 17, 2026',
    folder: 'Jungan Fest (17-01-2026)',
    images: [
'3193ff19-f360-452b-a3eb-b062a47d4bfc.jpeg',
      '687A3097.jpeg',
      '687A3191.jpeg',
    ],
  },
  {
    id: 13.5,
    title: 'Annual Science Exhibition',
    category: 'School Events',
    date: 'July 5, 2025',
    folder: 'Science exhibition',
    images: [
      'IMG-20250705-WA0021.jpg',
      'IMG-20250705-WA0026.jpg',
      'IMG-20250705-WA0030.jpg',
      'IMG-20250705-WA0034.jpg',
      'IMG-20250705-WA0035.jpg',
    ],
  },
  {
    id: 14,
    title: 'AHWS Baby Show',
    category: 'School Events',
    date: 'October 2, 2024',
    folder: 'AHWS Baby Show (02-10-2024)',
    images: [
'DSC_0200.jpeg',
      'DSC_0217.jpeg',
      'DSC_0249.jpeg',
    ],
  },
  {
    id: 15,
    title: 'Cartoon Themed Baby Show 2025',
    category: 'School Events',
    date: 'November 22, 2025',
    folder: 'Cartoon Themed Baby Show (22-11-2025)',
    images: [
'IMG_3376.jpg',
      'IMG_3412.jpg',
      'IMG_3450.jpg',
    ],
  },
  {
    id: 16,
    title: 'Alumni Meet 2024',
    category: 'School Events',
    date: 'November 11, 2024',
    folder: 'Alumni Meet 2024',
    images: [
'WhatsApp Image 2024-11-11 at 2.55.28 PM.jpeg',
      'WhatsApp Image 2024-11-12 at 9.04.30 AM.jpeg',
      'WhatsApp Image 2024-11-12 at 9.04.31 AM.jpeg',
    ],
  },
  {
    id: 17,
    title: 'Scribblers AHWS Events',
    category: 'School Events',
    date: 'November 29, 2025',
    folder: 'Scribblers AHWS Events (29-11-2025)',
    images: [
'20251129_105354.jpeg',
      '20251129_110757.jpeg',
      '20251129_122759.jpeg',
    ],
  },
  {
    id: 18,
    title: 'School Yatra',
    category: 'School Events',
    date: 'December 20, 2025',
    folder: 'School Yatra (20-12-2025)',
    images: [
'WhatsApp Image 2025-12-20 at 5.14.45 PM.jpeg',
      'WhatsApp Image 2025-12-20 at 5.14.46 PM (1).jpeg',
      'WhatsApp Image 2025-12-20 at 5.14.47 PM (1).jpeg',
    ],
  },
  {
    id: 19,
    title: '1st Day of New Session 2026',
    category: 'School Events',
    date: '2026',
    folder: '1st Day of 2026',
    images: [
'WhatsApp Image 2026-03-27 at 3.43.45 PM (5).jpeg',
      'WhatsApp Image 2026-03-27 at 3.43.46 PM (4).jpeg',
      'WhatsApp Image 2026-03-27 at 3.43.50 PM (6).jpeg',
    ],
  },
  {
    id: 20,
    title: 'Titans of Tomorrow – Cartoon Network',
    category: 'School Events',
    date: 'November 11, 2025',
    folder: 'Titans of Tomorrow (11-11-2025)',
    images: [
'WhatsApp Image 2025-11-14 at 10.18.42 AM.jpeg',
      'WhatsApp Image 2025-11-14 at 10.19.07 AM (3).jpeg',
      'WhatsApp Image 2025-11-14 at 10.19.08 AM (2).jpeg',
    ],
  },
  {
    id: 21,
    title: 'Visit of Guest',
    category: 'School Events',
    date: 'May 25, 2026',
    folder: 'Visit of Guest (25-05-2026)',
    images: [
'IMG_1703.JPG',
      'IMG_1707.JPG',
      'IMG_1712.JPG',
    ],
  },

  // ── Community & Outreach ──────────────────────────────────────────────
  {
    id: 22,
    title: 'RWA Health Check-up Camp',
    category: 'Community & Outreach',
    date: 'September 28, 2025',
    folder: 'RWA Health Check-up Camp (28-09-2025)',
    images: [
'WhatsApp Image 2025-09-28 at 1.50.55 PM.jpeg',
      'WhatsApp Image 2025-09-28 at 11.05.52 AM.jpeg',
      'WhatsApp Image 2025-09-28 at 11.05.53 AM (1).jpeg',
    ],
  },
  {
    id: 23,
    title: 'Dental Check-up Drive',
    category: 'Community & Outreach',
    date: 'May 13, 2026',
    folder: 'Dental Check-up Drive (13-05-2026)',
    images: [
'IMG_1062.jpeg',
      'IMG_1063.jpeg',
      'IMG_1086.jpeg',
    ],
  },
  {
    id: 24,
    title: 'Swachh Pakhwada – Cleanliness Drive',
    category: 'Community & Outreach',
    date: 'September 17, 2025',
    folder: 'Swatch Pakwara (17-09-2025)',
    images: [
'20250917_82840AMByGPSMapCamera.jpg',
      '20250917_82856AMByGPSMapCamera.jpg',
    ],
  },
  {
    id: 25,
    title: 'Vigilance Awareness Week',
    category: 'Community & Outreach',
    date: 'November 4, 2025',
    folder: 'Vigilance Awareness Week (04-11-2025)',
    images: [
'20251103_112132.jpeg',
      '20251103_112142.jpeg',
      '20251103_112225.jpeg',
    ],
  },

  // ── Workshops ─────────────────────────────────────────────────────────
  {
    id: 26,
    title: 'Summer Camp 2026',
    category: 'Workshops',
    date: 'May–June 2026',
    folder: 'Summer Camp 2026',
    images: [
'IMG_1786.JPG',
      'IMG_1852.JPG',
      'IMG_2306.JPG',
    ],
  },
  
  {
    id: 28,
    title: 'Mother\'s Day Celebration',
    category: 'Workshops',
    date: 'May 16, 2026',
    folder: "Mother_s Day Celebration (16-05-2026)",
    images: [
'IMG_1360.JPG',
      'IMG_1371.JPG',
      'IMG_1372.JPG',
    ],
  },
]

// Helper to build a public URL for a gallery image
function imgUrl(folder, filename) {
  if (!folder) return `./images/${filename}`
  return `./WEBSITE GALLERY/${encodeURIComponent(folder)}/${encodeURIComponent(filename)}`
}

// ─── VIDEO DATA ─────────────────────────────────────────────────────────────
const videos = [
  { id: 1, title: 'School Activities & Events', videoId: 'y9Ew2QONNPQ' },
  { id: 2, title: 'Learner Performances', videoId: 'aYty_Dx9YSE' },
  { id: 3, title: 'Campus Tour & Highlights', videoId: '57_cDpB684M' },
  { id: 4, title: 'Sports & Extra-Curriculars', videoId: '61HyDdWNMcg' },
  { id: 5, title: 'Academic Achievements', videoId: 'zZhYZBR35BM' },
  { id: 6, title: 'Annual Day Celebrations', videoId: 'LNpKBBK6fac' },
]

// ─── ACHIEVER DATA ───────────────────────────────────────────────────────────
const achieverCategories = ['All', 'Academic', 'Sports', 'Co-Curricular']

const achieverColors = ['#002147', '#1a5276', '#0e6655', '#6c3483', '#b9770e', '#1f618d', '#117864', '#a04000', '#2e4053', '#7d3c98']

const makeInitials = (name) => {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

const rawAchievers = [
  // CBSE Result — Class XII (Session 2025-26)
  { name: 'Utsav Jain', achievement: '96% Economics & 93% Accountancy – CBSE Class XII Board Exam', category: 'Academic', class: 'Class XII – 2025-26' },
  { name: 'Darsh Sanoria', achievement: '95% Business Studies, 92% Accountancy & 92% Physical Education – CBSE Class XII', category: 'Academic', class: 'Class XII – 2025-26' },
  { name: 'Harshad Mahor', achievement: '92% Business Studies & 91% Physical Education – CBSE Class XII Board Exam', category: 'Academic', class: 'Class XII – 2025-26' },

  // Inter-School & Zonal Achievements (2026-27)
  { name: 'Ravya Bansal', achievement: '3rd Position – Nishabd Sandesh Inter-School (JKPS Shalimar Bagh)', category: 'Co-Curricular', class: 'Class V – 2026-27' },
  { name: 'Ishant Tomar', achievement: '3rd Position – 200m Under-19 Zonal (Chhatrasal Stadium)', category: 'Sports', class: 'Class XI – 2026-27' },
  { name: 'Chahat Sharma', achievement: 'Gold Medal (1st Position) – Zonal Judo Competition (Under-17)', category: 'Sports', class: 'Class XI A – 2026-27' },
  { name: 'Garv Khowal', achievement: 'Bronze Medal (3rd Position) – Zonal Taekwondo Competition', category: 'Sports', class: 'Class X – 2026-27' },
  { name: 'Advik Chauhan', achievement: '3rd Position – Zonal Chess Competition', category: 'Sports', class: 'Class VI – 2026-27' },
  { name: 'Hanvika Dewan', achievement: '1st Position – Zonal Chess Competition', category: 'Sports', class: 'Class VII – 2026-27' },
  { name: 'Noman Mazhar', achievement: '3rd Position – Zonal Taekwondo Competition', category: 'Sports', class: 'Class X – 2026-27' },
  { name: 'Saksham Sharma', achievement: '1st Position – Zonal Taekwondo Competition', category: 'Sports', class: 'Class XI – 2026-27' },
  { name: 'Kartik Sanwerriya', achievement: '2nd Position – Zonal Taekwondo Competition', category: 'Sports', class: 'Class IX – 2026-27' },
  { name: 'Mannat', achievement: '2nd Position – Zonal Taekwondo Competition', category: 'Sports', class: 'Class VII – 2026-27' },
  { name: 'Kashish', achievement: '3rd Position – Zonal Taekwondo Competition', category: 'Sports', class: 'Class VII – 2026-27' },

  // AHPS Olympiad 2025
  { name: 'Harshad Mahor', achievement: '1st Rank – Maths Olympiad (AHPS Olympiad 2025)', category: 'Academic', class: 'Class XII-A – 2025' },
  { name: 'Zannat', achievement: '2nd Rank – English Olympiad (AHPS Olympiad 2025)', category: 'Academic', class: 'Class XI-A – 2025' },
  { name: 'Bhumika Sanoria', achievement: '2nd Rank – Science Olympiad (AHPS Olympiad 2025)', category: 'Academic', class: 'Class IX-A – 2025' },
  { name: 'Divy Darsh', achievement: '2nd Rank – Science Olympiad (AHPS Olympiad 2025)', category: 'Academic', class: 'Class V-A – 2025' },
  { name: 'Raghav Rohilla', achievement: '2nd Rank Science Olympiad & 3rd Rank Maths Olympiad (2025)', category: 'Academic', class: 'Class VIII-A – 2025' },
  { name: 'Kiaan Yadav', achievement: '3rd Rank – English Olympiad (AHPS Olympiad 2025)', category: 'Academic', class: 'Class I-A – 2025' },

  // AHPS Born to Win 2026 & Creative Lens
  { name: 'Hanvika Dewan', achievement: '1st Rank – AHPS Born to Win Winner (Chess & Dance)', category: 'Co-Curricular', class: 'Class VII – 2026' },
  { name: 'Abhimanyu, Okastein, Vivaan, Saksham & Sushant', achievement: '2nd Rank – Creative Lens (Movie: Ashore Sapne)', category: 'Co-Curricular', class: 'Class XI D – 2026' },

  // AHPS Mega Competition 2026 (Gold, Silver & Bronze)
  { name: 'Kinjal Sharma', achievement: 'Gold Medal – Hindi Extempore (Middle), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class VI – 2026' },
  { name: 'Hanvika Dewan', achievement: 'Gold Medal – Chess (Under-14 Girls), AHPS Mega Competition', category: 'Sports', class: 'Class VII – 2026' },
  { name: 'Aditya Singh', achievement: 'Gold Medal – Rangmanch (Secondary), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class IX – 2026' },
  { name: 'Bhavya Kumar', achievement: 'Gold Medal – Rangmanch (Secondary), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class IX – 2026' },
  { name: 'Kartik Sanweriya', achievement: 'Gold Medal – Rangmanch (Secondary), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class IX – 2026' },
  { name: 'Raghav Rohilla', achievement: 'Gold Medal – Rangmanch (Secondary), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class IX – 2026' },
  { name: 'Sufiyan Alam Khan', achievement: 'Gold Medal – Rangmanch (Secondary), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class IX – 2026' },
  { name: 'Tanmay', achievement: 'Gold Medal – Rangmanch (Secondary), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class IX – 2026' },
  { name: 'Shanaya', achievement: 'Gold Medal – Rangmanch (Secondary), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class IX – 2026' },
  { name: 'Ishant Tomar', achievement: 'Gold Medal – Athletics 200m Race (Under-17 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class XI A – 2026' },
  { name: 'Shreeyansh', achievement: 'Gold Medal – Chess (Under-19 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class XI A – 2026' },
  { name: 'Saksham', achievement: 'Gold Medal – Taekwondo (Under-17 Junior Boys), AHPS Mega Competition', category: 'Sports', class: 'Class XI A – 2026' },
  { name: 'Dhruv', achievement: 'Gold Medal – Athletics 200m Sprint (Under-19 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class XI B – 2026' },
  { name: 'Nidhi', achievement: 'Gold Medal – Rangmanch (Secondary), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class XII – 2026' },
  { name: 'Swati Kumari', achievement: 'Gold Medal – Athletics Shot Put (Under-19 Girls), AHPS Mega Competition', category: 'Sports', class: 'Class XII – 2026' },
  { name: 'Yashika', achievement: 'Gold Medal – Rangmanch (Secondary), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class XII – 2026' },
  { name: 'Zeenat', achievement: 'Gold Medal – Yoga (Under-19 Girls), AHPS Mega Competition', category: 'Sports', class: 'Class XII – 2026' },
  { name: 'Manan', achievement: 'Silver Medal – Badminton Doubles (Under-12 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class V – 2026' },
  { name: 'Kartik', achievement: 'Silver Medal – Badminton Doubles (Under-12 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class V – 2026' },
  { name: 'Gagan', achievement: 'Silver Medal – Badminton Doubles (Under-14 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class V – 2026' },
  { name: 'Anu Kashyap', achievement: 'Silver Medal – Hindi Couplet Recitation, AHPS Mega Competition', category: 'Co-Curricular', class: 'Class VI – 2026' },
  { name: 'Dhruv Sharma', achievement: 'Silver Medal – Yoga (Under-12), AHPS Mega Competition', category: 'Sports', class: 'Class VI – 2026' },
  { name: 'Aaryaj', achievement: 'Silver Medal – Taekwondo (Under-14 Cadet Boys), AHPS Mega Competition', category: 'Sports', class: 'Class VII – 2026' },
  { name: 'Daksh', achievement: 'Silver Medal – Hindi Essay Writing (Middle), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class VII – 2026' },
  { name: 'Pratham', achievement: 'Silver Medal – Badminton Doubles (Under-14 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class VIII – 2026' },
  { name: 'Mohd Sami', achievement: 'Silver Medal – Volleyball (Under-19 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class IX – 2026' },
  { name: 'Pankaj Kumar', achievement: 'Silver Medal – Volleyball (Under-19 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class IX – 2026' },
  { name: 'Suraj Kumar', achievement: 'Silver Medal – Volleyball (Under-19 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class IX – 2026' },
  { name: 'Ansh', achievement: 'Silver Medal – Yoga (Under-17 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class IX – 2026' },
  { name: 'Garv Khowal', achievement: 'Silver Medal – Taekwondo (Under-17 Junior Boys), AHPS Mega Competition', category: 'Sports', class: 'Class X – 2026' },
  { name: 'Mayank', achievement: 'Silver Medal – Volleyball (Under-19 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class X – 2026' },
  { name: 'Yash Raj', achievement: 'Silver Medal – Athletics Shot Put (Under-17 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class XI A – 2026' },
  { name: 'Palak', achievement: 'Silver Medal – Lawn Tennis (Under-17 Girls), AHPS Mega Competition', category: 'Sports', class: 'Class XI B – 2026' },
  { name: 'Vanshish Chauhan', achievement: 'Silver Medal – Athletics 800m Run (Under-17 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class XI C – 2026' },
  { name: 'Suraj', achievement: 'Silver Medal – Lawn Tennis (Under-17 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class XI C – 2026' },
  { name: 'Anshika Ray', achievement: 'Silver Medal – Yoga (Under-17 Girls), AHPS Mega Competition', category: 'Sports', class: 'Class XII – 2026' },
  { name: 'Devanshi Nagar', achievement: 'Silver Medal – Badminton (Under-19 Girls), AHPS Mega Competition', category: 'Sports', class: 'Class XII – 2026' },
  { name: 'Dhiren Suri', achievement: 'Silver Medal – Volleyball (Under-19 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class XII – 2026' },
  { name: 'Dipesh', achievement: 'Silver Medal – Volleyball (Under-19 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class XII – 2026' },
  { name: 'Prachi Kundra', achievement: 'Silver Medal – Athletics Long Jump (Under-19 Girls), AHPS Mega Competition', category: 'Sports', class: 'Class XII – 2026' },
  { name: 'Manash Ahmed', achievement: 'Bronze Medal – Hindi Recitation (With Action), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class IV – 2026' },
  { name: 'Shaurya Ranjan', achievement: 'Bronze Medal – Instrumental Solo (Secondary), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class XI A – 2026' },
  { name: 'Neer Jindal', achievement: 'Bronze Medal – Table Tennis (Under-17 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class XI D – 2026' },
  { name: 'Himanshi Singla', achievement: 'Bronze Medal – Solo Song (Secondary), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class XII – 2026' },

  // AHPS Mega Competition 2025
  { name: 'Aditya Singh', achievement: 'Gold Medal – Hindi Extempore (Middle), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class VIII – 2025' },
  { name: 'Yashi Mittal', achievement: 'Gold Medal – Hindi Essay Writing (Secondary), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class X – 2025' },
  { name: 'Bhavya Kumar', achievement: 'Gold Medal – Instrumental Solo (Middle), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class VIII – 2025' },
  { name: 'Dhruv Sharma', achievement: 'Gold Medal – Instrumental Solo (Primary), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class V – 2025' },
  { name: 'Kartik Mehroliya', achievement: 'Gold Medal – Instrumental Solo (Secondary), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class XII – 2025' },
  { name: 'Vishu Gupta', achievement: 'Gold Medal – Athletics Long Jump (Under-17 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class XII – 2025' },
  { name: 'Trishaan', achievement: 'Gold Medal – Science Quiz (Primary), AHPS Mega Competition', category: 'Academic', class: 'Class V – 2025' },
  { name: 'Divy Darsh', achievement: 'Gold Medal – Science Quiz (Primary), AHPS Mega Competition', category: 'Academic', class: 'Class V – 2025' },
  { name: 'Noman Mazhar', achievement: 'Gold Medal – Taekwondo (Under-17 Junior Boys), AHPS Mega Competition', category: 'Sports', class: 'Class IX – 2025' },
  { name: 'Hardik Jain', achievement: 'Gold Medal – Chess (Under-17 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class XII – 2025' },
  { name: 'Navika Jain', achievement: 'Gold Medal – Badminton (Under-17 Girls), AHPS Mega Competition', category: 'Sports', class: 'Class XII – 2025' },
  { name: 'Darsh Gupta', achievement: 'Silver Medal – Badminton (Under-17 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class X – 2025' },
  { name: 'Shitij Kumar', achievement: 'Silver Medal – Rope Skipping (Under-17 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class XII – 2025' },
  { name: 'Shanaya', achievement: 'Silver Medal – Solo Dance (Middle), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class VIII – 2025' },
  { name: 'Himashi Singla', achievement: 'Silver Medal – Solo Dance (Secondary), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class XI – 2025' },
  { name: 'Mannat', achievement: 'Silver Medal – Hindi Speech (With Action & Expression), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class VI – 2025' },
  { name: 'Raghav Rohilla', achievement: 'Silver Medal – Hindi Couplet Recitation, AHPS Mega Competition', category: 'Co-Curricular', class: 'Class VIII – 2025' },
  { name: 'Raj Jha', achievement: 'Silver Medal – Yoga (Under-17 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class XII – 2025' },
  { name: 'Aaryaj', achievement: 'Silver Medal – Taekwondo (Under-12 Sub-Junior Boys), AHPS Mega Competition', category: 'Sports', class: 'Class VI – 2025' },
  { name: 'Garv Khowal', achievement: 'Silver Medal – Taekwondo (Under-17 Junior Boys), AHPS Mega Competition', category: 'Sports', class: 'Class IX – 2025' },
  { name: 'Shivam Sharma', achievement: 'Silver Medal – Taekwondo (Under-17 Junior Boys), AHPS Mega Competition', category: 'Sports', class: 'Class IX – 2025' },
  { name: 'Khushi Yadav', achievement: 'Silver Medal – Taekwondo (Under-17 Junior Girls), AHPS Mega Competition', category: 'Sports', class: 'Class VIII – 2025' },
  { name: 'Anu Kashyap', achievement: 'Silver Medal – Hindi Recitation (With Action), AHPS Mega Competition', category: 'Co-Curricular', class: 'Class V – 2025' },
  { name: 'Ansh', achievement: 'Bronze Medal – Rope Skipping (Under-17 Boys), AHPS Mega Competition', category: 'Sports', class: 'Class VIII – 2025' },
]

const achievers = rawAchievers.map((item, idx) => ({
  id: idx + 1,
  ...item,
  initials: makeInitials(item.name),
  color: achieverColors[idx % achieverColors.length],
}))

const mainTabs = [
  { key: 'photos', label: '📸 Photo Gallery' },
  { key: 'videos', label: '📹 Video Gallery' },
  { key: 'achievers', label: '🏆 Achievers' },
]

// ─── COMPONENT ───────────────────────────────────────────────────────────────
export default function Gallery() {
  const location = useLocation()
  const [activeTab, setActiveTab] = useState(() => {
    const hash = window.location.hash.replace('#', '')
    return ['photos', 'videos', 'achievers'].includes(hash) ? hash : 'photos'
  })

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (location.hash) {
      const hash = location.hash.replace('#', '')
      if (['photos', 'videos', 'achievers'].includes(hash)) {
        setActiveTab(prev => (prev !== hash ? hash : prev))
        setTimeout(() => {
          const el = document.getElementById(hash)
          if (el) el.scrollIntoView({ behavior: 'smooth' })
        }, 100)
      }
    }
  }, [location.hash])
  
  const [photoFilter, setPhotoFilter] = useState('All')
  const [achieverFilter, setAchieverFilter] = useState('All')
  const [lightbox, setLightbox] = useState(null) // { src, title, date }

  const filteredPhotos = photoFilter === 'All' ? photos : photos.filter(p => p.category === photoFilter)
  const filteredAchievers = achieverFilter === 'All' ? achievers : achievers.filter(a => a.category === achieverFilter)

  const openLightbox = (event) => {
    setLightbox({
      src: imgUrl(event.folder, event.images[0]),
      title: event.title,
      date: event.date,
      images: event.images.map(img => imgUrl(event.folder, img)),
      idx: 0,
    })
  }

  const closeLightbox = () => setLightbox(null)

  const lightboxPrev = (e) => {
    if (e) e.stopPropagation()
    setLightbox(prev => {
      if (!prev || prev.images.length <= 1) return prev
      const newIdx = (prev.idx - 1 + prev.images.length) % prev.images.length
      return { ...prev, idx: newIdx, src: prev.images[newIdx] }
    })
  }

  const lightboxNext = (e) => {
    if (e) e.stopPropagation()
    setLightbox(prev => {
      if (!prev || prev.images.length <= 1) return prev
      const newIdx = (prev.idx + 1) % prev.images.length
      return { ...prev, idx: newIdx, src: prev.images[newIdx] }
    })
  }

  useEffect(() => {
    if (!lightbox) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') lightboxPrev()
      if (e.key === 'ArrowRight') lightboxNext()
    }
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [lightbox])

  return (
    <main className="gallery-page">
      <PageBanner title="Gallery" image="./new images/Thater/Festive School Music and Dance Performance.png" />

      {/* ── Main Tab Navigation ─────────────────────────────────────────── */}
      <section className="gallery-tabs-section">
        <div className="container">
          <div className="gallery-tabs">
            {mainTabs.map(tab => (
              <button
                key={tab.key}
                className={`gallery-tab-btn ${activeTab === tab.key ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tab Content ─────────────────────────────────────────────────── */}
      <div className="gallery-tab-content">

        {/* ─── Photo Gallery ─── */}
        {activeTab === 'photos' && (
          <section className="gallery-photos-section fade-in-tab">
            <div className="container">
              <h2 className="section-title" id="photos">📸 Photo Gallery</h2>
              <div className="divider-line" />

              {/* Filter Bar */}
              <div className="gallery-filter-bar">
                {photoCategories.map(cat => (
                  <button
                    key={cat}
                    className={`filter-btn ${photoFilter === cat ? 'active' : ''}`}
                    onClick={() => setPhotoFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Event Cards Grid */}
              <div className="photo-masonry-grid">
                {filteredPhotos.map((event, i) => (
                  <div
                    key={event.id}
                    className="photo-card"
                    style={{ animationDelay: `${i * 0.07}s` }}
                    onClick={() => openLightbox(event)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={e => e.key === 'Enter' && openLightbox(event)}
                  >
                    <div className="photo-card-image">
                      <img
                        src={imgUrl(event.folder, event.images[0])}
                        alt={event.title}
                        loading="lazy"
                        decoding="async"
                        onError={e => {
                          e.currentTarget.style.display = 'none'
                          e.currentTarget.parentElement.style.backgroundColor = '#002147'
                        }}
                      />
                      {event.images.length > 1 && (
                        <span className="photo-count-badge">+{event.images.length - 1} more</span>
                      )}
                    </div>
                    <div className="photo-card-overlay">
                      <h4>{event.title}</h4>
                      <span className="photo-card-date">📅 {event.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ─── Video Gallery ─── */}
        {activeTab === 'videos' && (
          <section className="gallery-videos-section fade-in-tab">
            <div className="container">
              <h2 className="section-title" id="videos">📹 Video Gallery</h2>
              <div className="divider-line" />
              <div className="video-grid">
                {videos.map((video, i) => (
                  <div
                    key={video.id}
                    className="video-card"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    <div className="video-embed-container">
                      <iframe
                        src={`https://www.youtube.com/embed/${video.videoId}`}
                        title={video.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                    <div className="video-info">
                      <h4 className="video-title">{video.title}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ─── Achievers ─── */}
        {activeTab === 'achievers' && (
          <section className="gallery-achievers-section fade-in-tab">
            <div className="container">
              <h2 className="section-title" id="achievers">🏆 Our Achievers</h2>
              <div className="divider-line" />

              <div className="gallery-filter-bar">
                {achieverCategories.map(cat => (
                  <button
                    key={cat}
                    className={`filter-btn ${achieverFilter === cat ? 'active' : ''}`}
                    onClick={() => setAchieverFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="achiever-grid">
                {filteredAchievers.map((a, i) => (
                  <div
                    key={a.id}
                    className="achiever-card"
                    style={{ animationDelay: `${i * 0.08}s` }}
                  >
                    <div className="achiever-avatar" style={{ background: `linear-gradient(135deg, ${a.color}, ${a.color}dd)` }}>
                      <span>{a.initials}</span>
                    </div>
                    <div className="achiever-info">
                      <h4 className="achiever-name">{a.name}</h4>
                      <p className="achiever-achievement">{a.achievement}</p>
                      <span className="achiever-class">🎓 {a.class}</span>
                    </div>
                    <div className="achiever-badge">
                      {a.category === 'Academic' && '📚'}
                      {a.category === 'Sports' && '🏅'}
                      {a.category === 'Co-Curricular' && '🎭'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>

      {/* ─── Lightbox Modal ─── */}
      {lightbox && (
        <div className="lightbox-overlay" onClick={closeLightbox} role="dialog" aria-modal="true" aria-label="Image Lightbox">
          <div className="lightbox-box" onClick={e => e.stopPropagation()}>
            <button type="button" className="lightbox-close" onClick={(e) => { e.stopPropagation(); closeLightbox() }} aria-label="Close">✕</button>
            <div className="lightbox-img-wrap">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="lightbox-img"
              />
              {lightbox.images.length > 1 && (
                <>
                  <button type="button" className="lightbox-nav lightbox-prev" onClick={lightboxPrev} aria-label="Previous">‹</button>
                  <button type="button" className="lightbox-nav lightbox-next" onClick={lightboxNext} aria-label="Next">›</button>
                  <div className="lightbox-counter">{lightbox.idx + 1} / {lightbox.images.length}</div>
                </>
              )}
            </div>
            <div className="lightbox-caption">
              <strong>{lightbox.title}</strong>
              <span>📅 {lightbox.date}</span>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

