const SYMBOLS = {
  orange: '<svg class="sym" viewBox="0 0 36 32" aria-hidden="true"><rect x="2" y="2" width="32" height="20" rx="3" fill="#ea781c"/><rect x="6" y="6" width="24" height="12" rx="1" fill="#1a140e"/><rect x="15" y="22" width="6" height="5" fill="#ea781c"/><rect x="8" y="27" width="20" height="3" rx="1.5" fill="#ea781c"/></svg>',
  tnt: '<svg class="sym tnt" viewBox="0 0 78 32" aria-hidden="true"><rect x="2" y="6" width="14" height="24" rx="4" fill="#c4302a" stroke="#ffd2b4"/><rect x="4" y="14" width="10" height="6" fill="#f0d278"/><path d="M9 6 C12 -2, 22 -1, 20 6" fill="none" stroke="#e6d296" stroke-width="2"/><circle cx="21" cy="4" r="3" fill="#ffc446"/><text x="28" y="23" font-size="16" font-weight="700" fill="#ffecd2" font-family="DejaVu Sans, sans-serif">TNT</text></svg>',
  blue: '<svg class="sym" viewBox="0 0 28 28" aria-hidden="true"><rect x="2" y="2" width="24" height="24" rx="3" fill="#2563eb" stroke="#b4cdff" stroke-width="2"/></svg>'
};
const NAMES = { orange: "orange desktop computer, website build", tnt: "TNT with dynamite, Tommy Trunks and Tyres, website contents", blue: "blue square, business" };
function marks(list) {
  return '<span class="marks" aria-label="' + list.map(k => NAMES[k]).join("; ") + '">' + list.map(k => SYMBOLS[k]).join("") + "</span>";
}
const TASKS = [
  { id: "t1-1", title: "Make your practice copy", from: "Thread 1, Lesson 1", symbols: ["orange"], why: "This starts the website build, on a copy, not the live site." },
  { id: "t1-3", title: "Change the words on the front page", from: "Thread 1, Lesson 3", symbols: ["orange", "tnt"], why: "Building the page, and changing its words, which are contents." },
  { id: "t1-6", title: "Look at the colours, fonts and spacing", from: "Thread 1, Lesson 6", symbols: ["orange"], why: "This is the look of the website design." },
  { id: "t1-5", title: "Put one real car on the Cars for sale page", from: "Thread 1, Lesson 5", symbols: ["orange", "tnt"], why: "Building, and putting a real car on the page." },
  { id: "t2-u1", title: "Find your way around the website", from: "Thread 2, Lesson U1", symbols: ["tnt"], why: "Proposal to check: using the site is not the same as website contents." },
  { id: "t2-u3", title: "Log one car in Car Hunter and see its profit", from: "Thread 2, Lesson U3", symbols: ["tnt", "blue"], why: "Using the site, and seeing the profit in dollars." },
  { id: "t5-a1", title: "Learn what an ABN is", from: "Thread 5, Lesson A1", symbols: ["blue"], why: "This is a business step. ABN registration is free, $0." },
  { id: "t4-b1", title: "Read why business money gets its own account", from: "Thread 4, Lesson B1", symbols: ["blue"], why: "This is a business step." },
  { id: "t3-m1", title: "Say how much of your starting money is capital", from: "Thread 3, Lesson M1", symbols: ["blue"], why: "This is a business money step." },
  { id: "t1-17", title: "Fill in one real detail on the site", from: "Thread 1, Lesson 17", symbols: ["orange", "tnt", "blue"], why: "Puts a real contact detail onto the site." }
];
const STORE = "tommy-private-task-progress-v1";
function loadDone() {
  try { return JSON.parse(localStorage.getItem(STORE) || "[]"); } catch (e) { return []; }
}
function saveDone(list) { localStorage.setItem(STORE, JSON.stringify(list)); }

const COURSE = [
  { id: "t1-1", title: "Make your practice copy", from: "Thread 1, Lesson 1", symbols: ["orange"] },
  { id: "t1-2", title: "Look inside a page", from: "Thread 1, Lesson 2", symbols: ["orange"] },
  { id: "t1-3", title: "Change the words on the front page", from: "Thread 1, Lesson 3", symbols: ["orange", "tnt"] },
  { id: "t1-4", title: "Change a list in content/", from: "Thread 1, Lesson 4", symbols: ["orange", "tnt"] },
  { id: "t1-5", title: "Put your own cars on the Cars for sale page", from: "Thread 1, Lesson 5", symbols: ["orange", "tnt"] },
  { id: "t1-6", title: "Make the look yours: colours, fonts and spacing", from: "Thread 1, Lesson 6", symbols: ["orange"] },
  { id: "t1-7", title: "Make the logo and pictures yours", from: "Thread 1, Lesson 7", symbols: ["orange", "tnt"] },
  { id: "t1-8", title: "Your own how-to guides and demo videos", from: "Thread 1, Lesson 8", symbols: ["orange", "tnt"] },
  { id: "t1-9", title: "The forms: Sell Your Car and Contact", from: "Thread 1, Lesson 9", symbols: ["orange"] },
  { id: "t1-10", title: "The Enter code door and The Backroom", from: "Thread 1, Lesson 10", symbols: ["orange"] },
  { id: "t1-11", title: "The Backroom dashboard and Today's Three", from: "Thread 1, Lesson 11", symbols: ["orange", "tnt", "blue"] },
  { id: "t1-12", title: "Car Hunter", from: "Thread 1, Lesson 12", symbols: ["orange", "blue"] },
  { id: "t1-13", title: "Coach, and Connect your ChatGPT", from: "Thread 1, Lesson 13", symbols: ["orange"] },
  { id: "t1-14", title: "Thinking Space, Learn & Mindset, and the plans", from: "Thread 1, Lesson 14", symbols: ["orange"] },
  { id: "t1-15", title: "Settings, backups, music, Ask Buddy, and the Human Design layer", from: "Thread 1, Lesson 15", symbols: ["orange"] },
  { id: "t1-16", title: "The Developer Room and its Approval Queue", from: "Thread 1, Lesson 16", symbols: ["orange"] },
  { id: "t1-17", title: "Fill in the placeholders with your real details", from: "Thread 1, Lesson 17", symbols: ["orange", "tnt", "blue"] },
  { id: "t1-18", title: "Build one page from scratch", from: "Thread 1, Lesson 18", symbols: ["orange", "tnt", "blue"] },
  { id: "t1-19", title: "Moving the accounts: use the existing handover", from: "Thread 1, Lesson 19", symbols: ["orange"] },
  { id: "t1-20", title: "The \"it's mine now\" check", from: "Thread 1, Lesson 20", symbols: ["orange", "tnt"] },
  { id: "t2-u1", title: "Find your way around", from: "Thread 2, Lesson U1", symbols: ["tnt"] },
  { id: "t2-u2", title: "Start your day in The Backroom", from: "Thread 2, Lesson U2", symbols: ["tnt"] },
  { id: "t2-u3", title: "Keep track of cars with Car Hunter", from: "Thread 2, Lesson U3", symbols: ["tnt", "blue"] },
  { id: "t2-u4", title: "Notes, learning and plans", from: "Thread 2, Lesson U4", symbols: ["tnt"] },
  { id: "t2-u5", title: "Ask for help", from: "Thread 2, Lesson U5", symbols: ["tnt"] },
  { id: "t2-u6", title: "Keep your saved stuff safe", from: "Thread 2, Lesson U6", symbols: ["tnt"] },
  { id: "t3-m1", title: "Your starting money is capital", from: "Thread 3, Lesson M1", symbols: ["blue"] },
  { id: "t3-m2", title: "Investing means putting capital into a project", from: "Thread 3, Lesson M2", symbols: ["blue"] },
  { id: "t3-m3", title: "Protecting the money", from: "Thread 3, Lesson M3", symbols: ["blue"] },
  { id: "t3-m4", title: "Practise with the Business Discipline calculator", from: "Thread 3, Lesson M4", symbols: ["blue", "tnt"] },
  { id: "t4-b1", title: "Why keep them apart", from: "Thread 4, Lesson B1", symbols: ["blue"] },
  { id: "t4-b2", title: "Up Bank and business use", from: "Thread 4, Lesson B2", symbols: ["blue"] },
  { id: "t4-b3", title: "Recorded options and costs", from: "Thread 4, Lesson B3", symbols: ["blue"] },
  { id: "t5-a1", title: "Learn what an ABN is", from: "Thread 5, Lesson A1", symbols: ["blue"] },
  { id: "t5-a2", title: "Get ready", from: "Thread 5, Lesson A2", symbols: ["blue"] },
  { id: "t5-a3", title: "Register, when you choose to", from: "Thread 5, Lesson A3", symbols: ["blue"] },
  { id: "t5-a4", title: "Business name, next", from: "Thread 5, Lesson A4", symbols: ["blue"] },
  { id: "t6-e1", title: "Why two email addresses", from: "Thread 6, Lesson E1", symbols: ["blue"] },
  { id: "t6-e2", title: "ProtonMail", from: "Thread 6, Lesson E2", symbols: ["blue"] },
  { id: "t6-e3", title: "Gmail", from: "Thread 6, Lesson E3", symbols: ["blue"] },
  { id: "t6-e4", title: "Keep them safe", from: "Thread 6, Lesson E4", symbols: ["blue"] },
  { id: "t7-r1", title: "Every project gets a card", from: "Thread 7, Lesson R1", symbols: ["blue"] },
  { id: "t7-r2", title: "The rule in one line", from: "Thread 7, Lesson R2", symbols: ["blue"] },
  { id: "t7-r3", title: "If a project loses money", from: "Thread 7, Lesson R3", symbols: ["blue"] },
  { id: "t7-r4", title: "Practise", from: "Thread 7, Lesson R4", symbols: ["blue", "tnt"] },
  { id: "t8-1", title: "Set up properly", from: "Thread 8, Step 1", symbols: ["blue"] },
  { id: "t8-2", title: "Keep money apart", from: "Thread 8, Step 2", symbols: ["blue"] },
  { id: "t8-3", title: "Know your capital", from: "Thread 8, Step 3", symbols: ["blue"] },
  { id: "t8-4", title: "Run each project", from: "Thread 8, Step 4", symbols: ["blue", "tnt"] },
  { id: "t8-5", title: "Keep records", from: "Thread 8, Step 5", symbols: ["blue"] },
  { id: "t8-6", title: "Protect the business", from: "Thread 8, Step 6", symbols: ["blue", "tnt"] },
  { id: "t8-7", title: "Find customers", from: "Thread 8, Step 7", symbols: ["blue", "tnt"] },
  { id: "t8-8", title: "Review and grow", from: "Thread 8, Step 8", symbols: ["blue"] }
];
function findLesson(id) {
  return COURSE.find(t => t.id === id) || TASKS.find(t => t.id === id);
}
