/** Free access key from web3forms.com. Enquiries are emailed to the address this key was created with. Public by design: safe in website code. */
export const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "09c1bd2f-d708-40d4-bd24-2a63c1ae60d7";

export const PHONE = "8005521088";
export const PHONE_INTL = "918005521088";
export const ADDRESS =
  "3C Mahavir Colony, Near Fab India Showroom, Ashok Nagar Main Road, Udaipur, Rajasthan.";

export const NAV = [
  ["home", "Home"],
  ["about", "About Us"],
  ["courses", "Courses"],
  ["why", "Why Choose Us"],
  ["gallery", "Gallery"],
  ["contact", "Contact"],
] as const;

export const COURSES = [
  { title: "ACCA", img: { src: "/gallery/g4.jpg", pos: "50% 35%", alt: "ACCA career awareness session" }, text: "Association of Chartered Certified Accountants (ACCA). One of the most recognized and globally accepted accounting qualifications, opening doors to high-paying jobs, international career opportunities, and financial expertise.", list: [] as string[] },
  { title: "11th & 12th Commerce", img: { src: "/classroom.jpg", pos: "50% 30%", alt: "Students studying in a commerce classroom" }, text: "Focus on Accountancy, Business Studies and Economics through concept-based learning, regular assessments, individual attention and structured board examination preparation.", list: ["Accountancy", "Business Studies", "Economics"] },
  { title: "Finance Courses", img: { src: "/gallery/g7.jpg", pos: "60% 40%", alt: "Teaching a finance and economics lesson on a smart board" }, text: "Courses categorized according to students' experience levels and goals, ranging from general financial literacy to professional certifications.", list: [] },
  { title: "Personality Development", img: { src: "/gallery/g2.jpg", pos: "50% 55%", alt: "Personality development talk on stage" }, text: "Develop communication, confidence, presentation abilities and interpersonal skills to become the best version of yourself.", list: [] },
  { title: "Skill Development", img: { src: "/gallery/g5.jpg", pos: "60% 25%", alt: "Interactive skill development workshop" }, text: "Build practical and professional skills that help you succeed in today's fast-paced and competitive world.", list: [] },
];

export const WHY = [
  ["Personalized Learning Approach", "shield"],
  ["Concept-Based Education", "bulb"],
  ["Practical Application", "target"],
  ["Experienced Mentorship", "users"],
  ["Confidence Building", "star"],
  ["Professional Skill Development", "brief"],
  ["Career Guidance", "compass"],
  ["Student-Focused Environment", "home"],
] as const;

export const JOURNEY = [
  "Learning and Concept Building",
  "Practical Application",
  "Confidence Building & Personality Development",
  "Assistance in Career Success",
];

export const GALLERY = [
  {
    "src": "/gallery/g1.jpg",
    "caption": "School auditorium session",
    "pos": "50% 60%",
    "alt": "Lotus Academy session in a school auditorium with students seated on the floor",
    "w": 816,
    "h": 612
  },
  {
    "src": "/gallery/g2.jpg",
    "caption": "Personality development talk",
    "pos": "50% 45%",
    "alt": "Presenter speaking on stage about personality development",
    "w": 900,
    "h": 1200
  },
  {
    "src": "/gallery/g3.jpg",
    "caption": "School visit",
    "pos": "50% 25%",
    "alt": "Kumud Dangi during a school visit exchanging gifts",
    "w": 868,
    "h": 1156
  },
  {
    "src": "/gallery/g4.jpg",
    "caption": "Career awareness: ACCA",
    "pos": "50% 40%",
    "alt": "Presenting an ACCA career awareness session with a projector",
    "w": 868,
    "h": 1156
  },
  {
    "src": "/gallery/g5.jpg",
    "caption": "Interactive workshop",
    "pos": "60% 30%",
    "alt": "Interactive workshop with a presenter addressing seated students",
    "w": 868,
    "h": 1156
  },
  {
    "src": "/gallery/g6.jpg",
    "caption": "Student Q&A",
    "pos": "40% 55%",
    "alt": "Students asking questions during a session in the hall",
    "w": 868,
    "h": 1156
  },
  {
    "src": "/gallery/g7.jpg",
    "caption": "Classroom session",
    "pos": "60% 45%",
    "alt": "Teaching a classroom session using a presentation on the smart board",
    "w": 1200,
    "h": 900
  }
] as const;

export const TESTIMONIALS = [
  { name: "Aditya Gumber", role: "F3 student · Saharanpur, Uttar Pradesh", text: "Hello Everyone, I am Aditya from Saharanpur, Uttar Pradesh.\nI took F3 lectures from Kumud Maam (The Lotus Academy) and I had wonderful experience studying with her.\nMy main aim of joining Lotus Academy to build up my concepts which will help to become a good professional and to compete with this Competitive world.\nI am gladful to have her as my mentor.\nThank you so much maam ❤️" },
  { name: "Kunal Soni", role: "ACCA student", text: "Hey there, I am Kunal, a ACCA student and also a student of Lotus Academy and I am really satisfied with the way they teach and the flexibility they provide to students for concepts clarity. A thing I must mention which is my favourite: teachers are really friendly not only while teaching but also when you need an important advice from experienced person.\nI would definitely recommend Lotus Academy for your ACCA journey. 😄" },
  { name: "Sameer Gupta", role: "ACCA student", text: "I am Sameer Gupta and I am an aspiring student of ACCA.\nI have started my journey with this coaching and got a brief review about ACCA.\nThere is great subject understanding through teachers and timely doubt session used to be taken by faculties along with test for better preparation.\nI am satisfied with Lotus Academy.\nIt had helped me a lot in order to clear my papers and last but not the least your guidance and experience is the best part which any coaching could do for their students as a mentor.\nThank you" },
  { name: "Akshit Bhutan", role: "ACCA student", text: "I had a great experience studying ACCA with Lotus Academy ✨\nIt was difficult to find anyone providing ACCA chapter-by-chapter live classes. If you are looking for that, I would definitely recommend Lotus Academy to all the people on their journey of becoming an ACCA." },
  { name: "Vishwas Agarwal", role: "Lotus Academy student", text: "One of the best coaching institutes. Faculty have great experience and are very kind in nature, and one of the best parts of this institute is their results success ratio, which is 100 percent.\nI am really happy and proud to be part of this institute!" },
  { name: "Priyanshi Jain", role: "ACCA student", text: "The faculty of Lotus Academy is one of the best faculty. Teachers of this academy are so cooperative and motivating. I have had a very good experience with this institution." },
  { name: "Mayank Ramachandani", role: "ACCA student", text: "Lotus Academy is an excellent choice for students aspiring to complete their ACCA qualifications. With its robust curriculum, experienced faculty, comprehensive learning resources, and outstanding student support, the academy stands out as a leader in ACCA education. Whether you are just starting your ACCA journey or looking to complete the final stages, Lotus Academy provides the tools and environment necessary for success." },
];

export const FAQS = [
  ["What courses are available at Lotus Academy?", "We offer ACCA, 11th & 12th Commerce, Finance Courses, Personality Development and Skill Development."],
  ["What is ACCA?", "ACCA is the Association of Chartered Certified Accountants, a globally recognized accounting qualification."],
  ["Do you offer 11th and 12th Commerce classes?", "Yes. We cover Accountancy, Business Studies and Economics with concept-based learning, regular assessments and board exam preparation."],
  ["Are finance courses available for beginners?", "Programs are grouped by experience level and career goals, from general financial literacy to professional certifications. Contact us to find the right level."],
  ["Do you provide personality development training?", "Yes. Focus areas include communication, confidence building, public speaking, personal grooming and professional etiquette."],
  ["How can I enquire about admissions?", `Use the enquiry form, tap WhatsApp Enquiry, or call ${PHONE}.`],
  ["Where is Lotus Academy located?", "3C Mahavir Colony, near Fab India showroom, Ashok Nagar Main Road, Udaipur, Rajasthan."],
] as const;
