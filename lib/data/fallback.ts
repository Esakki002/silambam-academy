export interface WeaponItem {
  id: string;
  slug: string;
  name: string;
  tamilName?: string;
  description: string;
  category: 'weapon' | 'specialised';
  imageUrl: string;
  videoUrl?: string;
  sortOrder: number;
}

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  date: string;
  venue: string;
  category: string;
  coverImage: string;
  description: string;
  registrationUrl?: string;
  isUpcoming: boolean;
}

export interface GalleryItem {
  id: string;
  album: string;
  title: string;
  url: string;
  type: 'image' | 'video';
}

export const FALLBACK_SETTINGS = {
  name: "TEAM J Silambam Academy",
  tamilName: "சிலம்பம்",
  motto: "Discipline in Every Step. Strength in Every Move. Tradition in Every Heart.",
  tagline: "Preserving Tradition, Developing Champions.",
  description: `TEAM J Silambam Academy is dedicated to preserving, promoting, and teaching Silambam, the traditional Tamil martial art of Tamil Nadu. Our academy combines traditional martial arts techniques with discipline, physical fitness, confidence, self-control, and character development.

Under the leadership of Chief Coach Dr.G. Jagadeesh, TEAM J has trained thousands of students and encouraged young talents to participate in district, state, national, and international-level competitions.

Through structured training, performances, competitions, and continuous mentorship, our mission is to develop skilled martial artists, responsible individuals, and future champions while keeping our rich Tamil martial arts heritage alive for generations to come.`,
  vision: "Our vision is to establish TEAM J Silambam Academy as a leading centre for traditional Silambam training, athlete development, and cultural preservation.",
  futureGoals: [
    "Promote Silambam among children, youth, and adults across Tamil Nadu and beyond.",
    "Develop district, state, national, and international-level Silambam champions.",
    "Provide structured training and competition opportunities for talented students.",
    "Preserve authentic Silambam techniques and pass them on to future generations.",
    "Expand our academy to reach more communities and aspiring martial artists.",
    "Encourage students to pursue excellence through discipline, dedication, respect, and perseverance.",
    "Promote the recognition of Silambam on national and international platforms."
  ],
  pullQuote: "Our mission is not just to train fighters, but to build confident individuals, disciplined minds, and future leaders through Silambam.",
  coach: {
    name: "Dr.G. Jagadeesh",
    title: "Chief Coach | Silambam Master | Founder/Leader of TEAM J Silambam Academy",
    bio: `Dr.G. Jagadeesh is a dedicated Silambam practitioner, coach, and mentor with approximately 15 years of experience in the traditional Tamil martial art of Silambam. Beginning his journey at the age of seven, he has devoted his life to learning, teaching, and promoting this valuable cultural heritage.

With more than 5,000 stage performances and experience training thousands of students, he has worked to bring Silambam to wider audiences and inspire young practitioners to pursue excellence.

As Chief Coach of TEAM J Silambam Academy, he focuses on developing students' martial arts skills, discipline, confidence, and competitive abilities. His students have earned achievements at various competition levels, including state, national, and international platforms, with world-record achievements among those associated with his students.

His professional journey also includes recognition as a Silambam Master by the Tamil Nadu Department of Art and Culture, teaching-related involvement in the Diploma in Silambam programme at Tamil Nadu Open University, and an honorary doctorate from International Tamil Cultural University.`,
    philosophy: "Silambam is more than a martial art; it is a tradition, a discipline, and a responsibility to future generations.",
    photoUrl: "/coach/jagadeesh-placeholder.webp",
    credentials: [
      "Approximately 15 years of experience in Silambam training and practice",
      "More than 5,000 stage performances and demonstrations promoting traditional Silambam",
      "Trained thousands of students in traditional Silambam techniques, discipline, and physical fitness",
      "Guided students who have achieved medals and recognition at district, state, national, and international levels",
      "Mentored students associated with world-record achievements",
      "Experience in coaching, student development, martial arts demonstrations, and competition preparation",
      "Teaching Counsellor associated with the Diploma in Silambam programme at Tamil Nadu Open University",
      "Recognised as a Silambam Master by the Tamil Nadu Department of Art and Culture",
      "Recipient of an honorary doctorate from International Tamil Cultural University"
    ]
  },
  facts: [
    { number: "15", prefix: "~", suffix: " Years", label: "of Experience in Silambam" },
    { number: "5000", prefix: "", suffix: "+", label: "Stage Performances" },
    { number: "1000", prefix: "Thousands", suffix: "+", label: "of Students Trained" },
    { number: "100", prefix: "", suffix: "%", label: "District to International Medals" }
  ],
  contact: {
    email: "teamjoffcial@gmail.com",
    phone: "99434 88114",
    phoneDisplay: "+91 99434 88114",
    whatsapp: "99434 88114",
    whatsappLink: "https://wa.me/919943488114",
    address: "RTO Beach, Water Land Dr Rd, Valmiki Nagar, Kaveri Nagar, Lakshman Perumal Nagar, Chennai, Tamil Nadu 600041",
    mapEmbedUrl: "https://maps.google.com/maps?q=RTO+Beach,+Valmiki+Nagar,+Chennai+600041&t=&z=15&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl: "https://maps.google.com/?q=RTO+Beach+Valmiki+Nagar+Chennai",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    facebook: "https://facebook.com"
  },
  weaponsClosingNote: "Our training emphasises discipline, safety, respect for tradition, physical fitness, and responsible weapon handling. Training is conducted progressively according to students' age, skill level, and readiness."
};

export const FALLBACK_WEAPONS: WeaponItem[] = [
  {
    id: "1",
    slug: "silambam-staff",
    name: "Silambam Staff",
    tamilName: "சிலம்பம் நெடுங்கம்பு",
    description: "Traditional staff techniques, strikes, blocks, and coordinated movements.",
    category: "weapon",
    imageUrl: "/weapons/silambam-staff.webp",
    sortOrder: 1
  },
  {
    id: "2",
    slug: "surul-pattai",
    name: "Surul (Surul Pattai)",
    tamilName: "சுருள்பட்டை",
    description: "Traditional flexible weapon handling and movement techniques.",
    category: "weapon",
    imageUrl: "/weapons/surul-pattai.webp",
    sortOrder: 2
  },
  {
    id: "3",
    slug: "maan-kombu",
    name: "Maan Kombu",
    tamilName: "மான் கொம்பு",
    description: "Traditional deer-horn weapon techniques.",
    category: "weapon",
    imageUrl: "/weapons/maan-kombu.webp",
    sortOrder: 3
  },
  {
    id: "4",
    slug: "sword-vaal",
    name: "Sword (Vaal)",
    tamilName: "வாள் வீச்சு",
    description: "Traditional sword-handling skills, defensive movements, and coordination.",
    category: "weapon",
    imageUrl: "/weapons/sword-vaal.webp",
    sortOrder: 4
  },
  {
    id: "5",
    slug: "eetti-spear",
    name: "Eetti (Spear)",
    tamilName: "ஈட்டி",
    description: "Traditional spear-handling techniques and controlled movements.",
    category: "weapon",
    imageUrl: "/weapons/eetti-spear.webp",
    sortOrder: 5
  },
  {
    id: "6",
    slug: "valari",
    name: "Valari",
    tamilName: "வளரி",
    description: "Introduction to traditional Valari weapon skills and techniques.",
    category: "weapon",
    imageUrl: "/weapons/valari.webp",
    sortOrder: 6
  },
  {
    id: "7",
    slug: "pichuva-knife",
    name: "Pichuva (Pichuva Knife)",
    tamilName: "பிச்சுவா கத்தி",
    description: "Traditional weapon familiarisation and controlled practice.",
    category: "weapon",
    imageUrl: "/weapons/pichuva-knife.webp",
    sortOrder: 7
  },
  {
    id: "8",
    slug: "alangara-silambam",
    name: "Alangara Silambam",
    tamilName: "அலங்கார சிலம்பம்",
    description: "Artistic Silambam demonstrations featuring rhythm, coordination, agility, and graceful weapon movements.",
    category: "specialised",
    imageUrl: "/weapons/alangara-silambam.webp",
    sortOrder: 8
  },
  {
    id: "9",
    slug: "combat-fighting",
    name: "Combat Fighting",
    tamilName: "போர்முறை சண்டை",
    description: "Structured combat training focused on timing, distance, defensive skills, reflexes, and controlled sparring.",
    category: "specialised",
    imageUrl: "/weapons/combat-fighting.webp",
    sortOrder: 9
  },
  {
    id: "10",
    slug: "martial-arts-techniques",
    name: "Martial Arts Techniques",
    tamilName: "அடிவரிசை & மெய்வரிசை",
    description: "Footwork, attack and defence movements, blocks, counters, body coordination, balance, agility, and practical application of traditional techniques.",
    category: "specialised",
    imageUrl: "/weapons/martial-arts-techniques.webp",
    sortOrder: 10
  }
];

export const FALLBACK_FAQS = [
  {
    question: "Who can join TEAM J Silambam Academy?",
    answer: "Our academy welcomes children (ages 5 and above), youth, and adults. Students are grouped into structured cohorts suited to their physical development, readiness, and skill level."
  },
  {
    question: "What should I bring to my first session?",
    answer: "Wear comfortable athletic training pants and a t-shirt allowing unhindered mobility. Training staffs and specialised equipment are made available during beginning instruction."
  },
  {
    question: "Is Silambam safe for young children?",
    answer: "Yes, our training prioritises safety, core discipline, balance, and spatial awareness. Weapon training commences with foundational footwork (Kaalvari) and controlled movements under personal master supervision."
  },
  {
    question: "How do training batches and classes work?",
    answer: "Classes are held regularly with morning and evening sessions across weekdays and weekends. Specific batch schedules are shared directly upon enquiry to best match your age cohort."
  },
  {
    question: "How do I enrol or apply for admission?",
    answer: "You can submit the online admission form on this website or reach out directly via WhatsApp at 99434 88114 to schedule an introductory campus visit."
  },
  {
    question: "Where is the academy located?",
    answer: "We train at RTO Beach, Water Land Drive Road, Valmiki Nagar, Chennai 600041, providing an open beachfront training environment rooted in Tamil tradition."
  }
];

export const FALLBACK_EVENTS: EventItem[] = [
  {
    id: "1",
    slug: "state-level-silambam-championship-2026",
    title: "Tamil Nadu State Silambam Championship 2026",
    date: "December 20, 2026",
    venue: "Jawaharlal Nehru Indoor Stadium, Chennai",
    category: "Championship",
    coverImage: "/events/championship-cover.webp",
    description: "Academy students will participate in individual forms, synchronized Alangara Silambam, and weapon sparring across junior and senior divisions.",
    registrationUrl: "https://wa.me/919943488114?text=Championship+Registration",
    isUpcoming: true
  },
  {
    id: "2",
    slug: "beachside-demonstration-camp",
    title: "Beachside Sunrise Demonstration & Masterclass",
    date: "December 05, 2026",
    venue: "RTO Beach, Valmiki Nagar, Chennai",
    category: "Demonstration",
    coverImage: "/events/beach-masterclass.webp",
    description: "An open cultural demonstration led by Chief Coach Dr.G. Jagadeesh showcasing traditional staff routines, Maan Kombu, and Surul Pattai techniques.",
    registrationUrl: "https://wa.me/919943488114?text=Beach+Masterclass",
    isUpcoming: true
  },
  {
    id: "3",
    slug: "youth-talent-identification-trials",
    title: "Youth Talent Identification & Induction Trials",
    date: "January 15, 2027",
    venue: "Valmiki Nagar Training Ground, Chennai",
    category: "Trials",
    coverImage: "/events/youth-trials.webp",
    description: "Special admission and evaluation session for aspiring martial artists interested in joining the tournament training cohort.",
    registrationUrl: "/admission",
    isUpcoming: true
  },
  {
    id: "4",
    slug: "annual-cultural-heritage-showcase",
    title: "Annual Tamil Martial Arts Heritage Showcase",
    date: "October 12, 2026",
    venue: "Kalaivanar Arangam, Chennai",
    category: "Performance",
    coverImage: "/events/heritage-showcase.webp",
    description: "A landmark demonstration featuring over 150 TEAM J practitioners performing multi-weapon choreography before cultural delegates.",
    isUpcoming: false
  }
];

export const FALLBACK_GALLERY: GalleryItem[] = [
  {
    id: "g1",
    album: "Stage Performances",
    title: "Synchronised Staff Sweep Demonstration",
    url: "/gallery/album-performances.webp",
    type: "image"
  },
  {
    id: "g2",
    album: "Beach Training",
    title: "Morning Footwork & Agility Drill at RTO Beach",
    url: "/gallery/album-training.webp",
    type: "image"
  },
  {
    id: "g3",
    album: "Tournaments",
    title: "State Championship Medal Ceremony",
    url: "/gallery/album-awards.webp",
    type: "image"
  },
  {
    id: "g4",
    album: "Stage Performances",
    title: "Maan Kombu & Surul Pattai Combat Demo",
    url: "/events/heritage-showcase.webp",
    type: "image"
  },
  {
    id: "g5",
    album: "Beach Training",
    title: "Youth Cohort Kaalvari Drill",
    url: "/events/beach-masterclass.webp",
    type: "image"
  },
  {
    id: "g6",
    album: "Tournaments",
    title: "National Invitational Gold Finish",
    url: "/events/championship-cover.webp",
    type: "image"
  }
];

