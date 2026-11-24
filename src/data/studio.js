// Everything about the studio, copied from olgatislinapianostudio.com.
// Each school year, update `calendar` and `tuition` here; the pages read from this file.

export const studio = {
  teacher: "Olga Tislina",
  name: "Olga Tislina Piano Studio",
  phone: "703-919-1736",
  phoneHref: "tel:+17039191736",
  email: "olga_tislina@yahoo.com",
  location: "Falls Church City, VA 22046",
  // Free email delivery for the contact form: get an access key at web3forms.com
  // and put it in .env as VITE_WEB3FORMS_KEY (and in Vercel's environment variables).
  web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || "",
};

export const credentials = [
  { label: "State-certified", detail: "music educator" },
  { label: "MTNA", detail: "Music Teachers National Association member" },
  { label: "NVMTA", detail: "Northern Virginia Music Teachers Association member" },
  { label: "25+ years", detail: "teaching in Ukraine and the US" },
];

export const lessonPlaces = [
  {
    id: "studio",
    title: "In the studio",
    text: "Lessons at Olga’s home studio in the City of Falls Church.",
  },
  {
    id: "home",
    title: "In your home",
    text: "Olga comes to the student’s house for the lesson.",
  },
];

// Monthly tuition, 2026–2027. Rates are in US dollars per month.
export const tuition = {
  year: "2026–2027",
  monthlyPayments: 9,
  lessonsPerYear: 36,
  firstMonth: "September",
  lastMonth: "June",
  dueDay: 1,
  graceDays: 5,
  lateFeePercent: 10,
  paymentMethods: ["Bank transfer (Zelle preferred)", "Venmo", "Check"],
  rates: [
    { minutes: 30, studio: 212, home: 252 },
    { minutes: 45, studio: 300, home: 340 },
    { minutes: 60, studio: 400, home: 440 },
  ],
  notes: [
    "Tuition is spread evenly over the academic year: the total annual tuition is divided into 9 equal monthly payments, so the monthly amount stays the same whether a month has two, three, four, or five scheduled lessons.",
    "Depending on the student’s age and level, weekly private lessons are 30, 45, or 60 minutes. Students entering their second year of piano study are encouraged to enroll in 45-minute lessons.",
    "For in-home lessons with multiple students, the second student and each additional student are charged the in-studio rate.",
  ],
  covers: [
    "The student’s weekly lessons",
    "Teacher lesson preparation and individualized lesson plans",
    "Piano maintenance",
    "Membership in professional organizations",
    "The teacher’s continuing education",
    "Attendance at National Music Teachers Association conferences",
    "The teacher’s participation in NVMTA events, up to six hours per event",
  ],
  notIncluded: "Music books, materials, and state events are not included in tuition and are the student’s responsibility.",
};

export const calendar = {
  year: "2026–2027",
  firstDay: "2026-09-01",
  lastDay: "2027-06-05",
  breaks: [
    { name: "Thanksgiving Break", start: "2026-11-22", end: "2026-11-29" },
    { name: "Winter Break", start: "2026-12-20", end: "2027-01-03" },
    { name: "Spring Break", start: "2027-03-28", end: "2027-04-04" },
  ],
  summer: "Summer lessons are available on demand.",
};

export const policies = [
  {
    id: "attendance",
    title: "Attendance",
    points: [
      "Regular attendance is expected of all students.",
      "Tuition payments reserve an exclusive weekly lesson time with the teacher.",
    ],
  },
  {
    id: "cancellations",
    title: "Cancellations & make-ups",
    points: [
      "There are no make-up lessons or refunds for student absences, missed recitals, or missed studio events.",
      "If you can’t attend in person, the lesson may be held online (virtual lesson), or the student may record their assigned pieces and submit them for review during their scheduled lesson time. The teacher will provide comments and suggestions for practice.",
      "If the teacher is unable to provide an in-person lesson, the lesson will either be rescheduled or refunded.",
      "Please provide at least 24 hours’ notice when canceling a lesson whenever possible.",
    ],
  },
  {
    id: "discontinuing",
    title: "Discontinuing lessons",
    points: ["Please provide 30 days’ notice if you plan to discontinue lessons."],
  },
  {
    id: "notes",
    title: "Arriving for lessons",
    points: [
      "Please arrive on time. Late arrivals will not result in an extended lesson.",
      "Please wait outside until the start of your lesson and until the previous student has been excused.",
    ],
  },
];

export const policyAcceptance = "Payment of tuition indicates acceptance of these studio policy terms.";

// Olga's own words from her About page.
export const bio = {
  intro:
    "I grew up in Ukraine and am a classically trained pianist. I was educated in the traditions of the classical Russian piano school and have been fortunate to study under the distinguished piano professors Igor Serbinsky and Theresa Kalmuchin, Distinguished Artist of Ukraine.",
  closing: "I love teaching and seeing my students grow and find their creative voice!",
};

export const timeline = [
  { when: "Age 6", what: "Started playing the piano." },
  {
    when: "Age 14",
    what: "Admitted to the Piano Performance program at the Denys Sechynskyy Music College in Ivano-Frankivsk, Western Ukraine. Graduated summa cum laude.",
  },
  {
    when: "Master’s degree",
    what: "Piano Performance, Pedagogy, and Music Education at Precarpathian National University, one of the oldest institutions of higher education in Western Ukraine.",
  },
  { when: "25+ years", what: "Teaching piano in Ukraine and the United States." },
];

export function formatMoney(value) {
  return `$${value}`;
}

// "2026-09-01" -> "September 1, 2026" (parsed as a calendar date, not a time, so time zones can't shift it)
export function formatDate(iso, { year = true } = {}) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    ...(year ? { year: "numeric" } : {}),
    timeZone: "UTC",
  });
}
