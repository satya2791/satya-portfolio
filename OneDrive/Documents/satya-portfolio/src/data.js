export const GH = 'https://github.com/satya2791'
export const LI = 'https://linkedin.com/in/satya-valli-boddupalli-368171337'
export const EM = 'satyavalliboddupalli2@gmail.com'
export const RESUME = '/Satya_Valli_Resume.docx'
export const ROLES = ['Frontend Developer', 'Aspiring AI Web Developer']

export const NAV = [['Home', '/'], ['About', '/about'], ['Skills', '/skills'], ['Projects', '/projects'], ['Education', '/education'], ['Contact', '/contact']]

const D = 'https://satya2791.github.io/'
// Add or change repo/demo URLs here. Leave demo '' and the button shows as disabled.
export const PROJECTS = [
  { title: 'Shopping List with Favourite Toggle', kind: 'React', year: '2025', tags: ['React', 'State Management', 'Local Storage'], repo: GH + '/shopping-list', demo: 'https://shopping-list-o3w36kix5-satya-0d92.vercel.app/', desc: 'A shopping list where items can be added, checked off and marked as favourites, with the list and favourites kept in sync as the state changes.' },
  { title: 'Simple Notes App', kind: 'React', year: '2025', tags: ['React', 'State Management', 'Local Storage'], repo: GH + '/simple-notes', demo: 'https://simple-notes-alpha-lake.vercel.app/', desc: 'A clean notes workspace for writing, editing and deleting short notes, with state management that keeps every note in the browser between sessions.' },
  { title: 'Random Quote Generator', kind: 'JavaScript', year: '2025', tags: ['JavaScript (ES6+)', 'Fetch API', 'Async/Await'], repo: GH + '/random-quote-generator', demo: D + 'random-quote-generator/', desc: 'Fetches a random quote from an API with the Fetch API and async/await, handling the loading and error states so the interface never feels stuck.' },
  { title: 'Pomodoro Focus Timer', kind: 'JavaScript', year: '2024', tags: ['JavaScript (ES6+)', 'DOM Manipulation', 'CSS3'], repo: GH + '/pomodoro-focus-timer', demo: D + 'pomodoro-focus-timer/', desc: 'A focus timer that runs work and break cycles with start, pause and reset controls, built around JavaScript timers and precise DOM updates.' },
  { title: 'To-Do List', kind: 'JavaScript', year: '2024', tags: ['JavaScript (ES6+)', 'Event Handling', 'DOM Manipulation'], repo: GH + '/to-do-list', demo: D + 'to-do-list/', desc: 'A task list with add, complete and remove actions, built to practise event handling, DOM manipulation and keeping the interface in sync with data.' },
  { title: 'Bill Splitter', kind: 'JavaScript', year: '2024', tags: ['JavaScript (ES6+)', 'DOM Manipulation', 'CSS3'], repo: GH + '/bill-splitter', demo: D + 'bill-splitter/', desc: 'Splits a bill between any number of people and shows each share instantly as amounts change, with input validation to keep the numbers sensible.' },
  { title: 'Student Result System', kind: 'JavaScript', year: '2024', tags: ['JavaScript (ES6+)', 'DOM Manipulation', 'CSS3'], repo: GH + '/student-result-system', demo: D + 'student-result-system/', desc: 'Takes subject marks, calculates the total, percentage and grade, and presents a clear result summary — a small tool for a very common student task.' },
]

export const SKILLS = {
  frontend: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Tailwind CSS', 'Responsive Design', 'DOM Manipulation', 'Event Handling', 'Promises & Async/Await', 'Fetch API', 'Local Storage'],
  tools: ['Git', 'GitHub', 'Visual Studio Code'],
  learning: ['Node.js', 'Express.js', 'REST APIs', 'Backend Development'],
}
