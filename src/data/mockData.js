export const INIT_NOTES = [
  {
    id: 1,
    title: 'Network Security — Chapter 4',
    body: `Key concepts from today's lecture:

• CIA Triad: Confidentiality, Integrity, Availability
• Firewalls work at the network layer to filter incoming/outgoing packets
• VPNs create encrypted tunnels — essential for public WiFi usage
• Stateful inspection vs packet filtering — know the difference!

Important: Midterm covers chapters 1–5. Focus on packet filtering vs stateful inspection. Prof mentioned at least one question on IDS types.

Personal notes: Review the Wireshark demo from class — it really helped visualize packet sniffing.`,
    tags: ['Cybersecurity', 'Lecture'],
    updatedAt: '2h ago',
  },
  {
    id: 2,
    title: 'Web Dev — React Hooks Summary',
    body: `Core Hooks:

useState → manages local component state
useEffect → handles side effects (API calls, timers, subscriptions)
useContext → access context without prop drilling
useReducer → complex state logic (like Redux but built-in)
useRef → mutable ref that doesn't trigger re-render

Custom Hooks:
- Prefix with "use" (convention + lint rule)
- Can combine built-in hooks
- Great for reusable logic (e.g., useFetch, useLocalStorage)

Todo: Build a small project using useState + useEffect + custom hook this weekend.`,
    tags: ['Web Dev', 'React'],
    updatedAt: 'Yesterday',
  },
  {
    id: 3,
    title: 'Project Proposal Draft',
    body: `Title: StudyFlow — AI-Powered Student Productivity Hub

Problem Statement:
Students struggle to manage notes, tasks, and study habits across multiple disconnected tools. This leads to missed deadlines, poor retention, and inefficient study habits.

Proposed Solution:
A unified productivity dashboard featuring note-taking, task management, study analytics, and cybersecurity awareness — all in one interface.

Tech Stack:
- Frontend: React + Vite + Tailwind CSS
- Data: LocalStorage (Phase 1), Firebase (Phase 2)
- Optional: OpenAI API for smart summarization

Still need to add:
→ User flow diagram
→ Tech stack justification section
→ Gantt chart / timeline
→ Competitive analysis (vs Notion, Todoist)`,
    tags: ['Project', 'Draft'],
    updatedAt: '3 days ago',
  },
  {
    id: 4,
    title: 'Database — Normalization Notes',
    body: `Normal Forms:

1NF: Eliminate duplicate columns, each cell has atomic value, no repeating groups
2NF: 1NF + remove partial dependencies (all non-key cols depend on full PK)
3NF: 2NF + remove transitive dependencies (no A→B→C where A is PK)
BCNF: Stronger 3NF — every determinant must be a candidate key

Example from class:
Student(StudentID, CourseID, InstructorID, InstructorPhone)
Problem: InstructorPhone depends on InstructorID, not the full PK
Fix: Split into Student_Course and Instructor tables

Denormalization: sometimes done for performance (data warehouses)`,
    tags: ['Database', 'Lecture'],
    updatedAt: '4 days ago',
  },
  {
    id: 5,
    title: 'Cybersecurity Quiz Prep — Thursday',
    body: `Topics confirmed for Thursday's quiz:

Malware Types:
- Virus: attaches to executable, needs user action to spread
- Worm: self-replicating, spreads via network without user
- Trojan: disguised as legitimate software
- Ransomware: encrypts files, demands payment
- Spyware: monitors user activity silently

Social Engineering:
- Phishing, Spear Phishing, Vishing, Smishing
- Pretexting, Baiting, Tailgating

Password Hashing:
⚠️ NEVER use MD5 or SHA1 for passwords — easily cracked
✓ Use bcrypt, scrypt, or Argon2

OWASP Top 10 (memorize top 5):
1. Broken Access Control
2. Cryptographic Failures  
3. Injection (SQLi, XSS)
4. Insecure Design
5. Security Misconfiguration

Practice: Complete TryHackMe "Pre-Security" path before Thursday`,
    tags: ['Cybersecurity', 'Quiz'],
    updatedAt: '5 days ago',
  },
  {
    id: 6,
    title: 'Algorithms — Big O Cheatsheet',
    body: `Time Complexity Quick Reference:

O(1)      → Constant   — Hash table lookup
O(log n)  → Log        — Binary search
O(n)      → Linear     — Simple loop
O(n log n)→ Linearithmic — Merge sort, quicksort (avg)
O(n²)     → Quadratic  — Bubble sort, nested loops
O(2ⁿ)     → Exponential — Recursive fibonacci (naive)

Space Complexity: always analyze alongside time!

Common interview traps:
- Sorting is always O(n log n) minimum (comparison based)
- Hash map operations are O(1) amortized, not worst case
- Recursion depth = stack space = O(depth) extra space`,
    tags: ['Algorithms', 'Cheatsheet'],
    updatedAt: '1 week ago',
  },
];

export const INIT_TASKS = [
  { id: 1, text: 'Submit Network Security assignment (Ch. 4 writeup)', done: false, priority: 'high', dueDate: 'Today' },
  { id: 2, text: 'Read Chapter 6: Intrusion Detection Systems', done: false, priority: 'high', dueDate: 'Tomorrow' },
  { id: 3, text: 'Complete React todo app for Web Dev class', done: false, priority: 'med', dueDate: 'Fri' },
  { id: 4, text: 'Write project proposal introduction paragraph', done: false, priority: 'high', dueDate: 'Thu' },
  { id: 5, text: 'Practice TryHackMe challenges (minimum 1 hour)', done: false, priority: 'med', dueDate: 'This week' },
  { id: 6, text: 'Review database normalization notes before quiz', done: true, priority: 'med', dueDate: 'Done' },
  { id: 7, text: 'Watch MIT OpenCourseWare video on SQL joins', done: true, priority: 'low', dueDate: 'Done' },
  { id: 8, text: 'Set up VS Code with ESLint + Prettier config', done: true, priority: 'low', dueDate: 'Done' },
  { id: 9, text: 'Email Prof. about project topic approval', done: false, priority: 'high', dueDate: 'Today' },
  { id: 10, text: 'Add Big O notes to Algorithms cheatsheet', done: false, priority: 'low', dueDate: 'Next week' },
];

export const WEEK_DATA = [
  { d: 'Mon', h: 2.5 },
  { d: 'Tue', h: 4.0 },
  { d: 'Wed', h: 1.5 },
  { d: 'Thu', h: 5.0 },
  { d: 'Fri', h: 3.5 },
  { d: 'Sat', h: 6.0 },
  { d: 'Sun', h: 2.0 },
];

export const RECENT_ACTIVITY = [
  { color: '#2d5be3', text: 'Created note: Cybersecurity Quiz Prep', time: '5 min ago' },
  { color: '#1a7a4a', text: 'Completed: Set up VS Code with ESLint', time: '2h ago' },
  { color: '#2d5be3', text: 'Updated: React Hooks Summary notes', time: 'Yesterday, 11:42 PM' },
  { color: '#b35e0a', text: 'Added 3 new high-priority tasks', time: 'Yesterday, 9:10 AM' },
  { color: '#1a7a4a', text: 'Completed: Database normalization review', time: '2 days ago' },
  { color: '#2d5be3', text: 'Created note: Algorithms Big O Cheatsheet', time: '1 week ago' },
];

export const CONTINUE_LEARNING = [
  { icon: '🔐', title: 'Network Security', sub: 'Ch. 6 – Intrusion Detection', pct: 68, color: '#2d5be3' },
  { icon: '⚛️', title: 'Web Development', sub: 'React Hooks & Custom Hooks', pct: 45, color: '#1a7a4a' },
  { icon: '🗄️', title: 'Databases', sub: 'SQL Joins & Subqueries', pct: 82, color: '#b35e0a' },
  { icon: '🧮', title: 'Algorithms', sub: 'Dynamic Programming', pct: 30, color: '#7c3aed' },
];
