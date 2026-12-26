/** Everything the site says. Edit here; the layout follows. */

export const EMAIL = 'jmoremong@hotmail.com'
export const LINKEDIN = 'https://www.linkedin.com/in/junior267'

export interface Project { title: string; line: string; detail: string; built: string }

export const PROJECTS: Project[] = [
  {
    title: 'Shift handover for a new security team',
    line: 'One place for who is on, and what they need to know.',
    detail: 'A newly formed security department needed to manage shifts and pass work between them. I built the system, with Microsoft sign-in and database rules that decide what each person can see, then hosted it on our own hardened servers.',
    built: 'Next.js, Supabase, Microsoft Entra ID, Proxmox, Nginx',
  },
  {
    title: 'IT governance from a blank page',
    line: 'A short charter, with standards that can change without it.',
    detail: 'I designed a principles-based framework covering support, documentation, software delivery, access and infrastructure. Each standard has its own version, so one can be updated without reopening the rest.',
    built: 'ISO/IEC 38500, ITIL 4, CIS Controls v8, NIST guidance',
  },
  {
    title: 'Customer messages over WhatsApp',
    line: 'Built in-house, for cost and control of the data.',
    detail: 'A proof of concept linking a customer management platform to WhatsApp. Every incoming message is checked against a signature before the system trusts it. It was chosen over a third-party vendor.',
    built: 'FastAPI, PostgreSQL, Meta Cloud API, HMAC-verified webhooks',
  },
  {
    title: 'A public dashboard, kept at arm’s length',
    line: 'Anyone can see the status. Nobody can reach the source.',
    detail: 'The public side runs separately from the core system that holds the data, with a WireGuard tunnel isolating the two.',
    built: 'Edge and core architecture, WireGuard',
  },
  {
    title: 'Paperwork that reads itself',
    line: 'Invoices, quotations and receipts, straight into procurement.',
    detail: 'An AI service that reads incoming documents for the procurement system. I also contributed to the company’s AI strategy and adopted a standard disclosure for AI-assisted documents.',
    built: 'Document AI, process automation',
  },
  {
    title: 'Food, before it is thrown away',
    line: 'Five people, three hours, Cape Town.',
    detail: 'I co-led a team at the GitHub and Andela developer lab at Africa Tech Festival, one of 90 developers selected. Our app connects food banks with organisations donating food, or selling it cheaply before it expires.',
    built: 'Hackathon, November 2026',
  },
]

export type Track = 'Work' | 'Learning' | 'Community'

export interface Note {
  id: string
  track: Track
  row: number
  /** [year, month 1-12]. `to` is the last month included. */
  from: [number, number]
  to: [number, number]
  title: string
  short: string
  place: string
  when: string
  text: string
  /** Only the year is known, so the note is drawn across it more faintly. */
  yearOnly?: boolean
  pitch: number
}

export const ROLL_START = 2020.5
export const ROLL_END = 2027

export const NOTES: Note[] = [
  { id: 'va', track: 'Work', row: 0, from: [2022, 4], to: [2022, 6], title: 'Executive Virtual Assistant', short: 'Assistant', place: 'HireMango, remote', when: 'April to June 2022', text: 'Supported executives day to day and handled confidential company information.', pitch: 56 },
  { id: 'jr', track: 'Work', row: 1, from: [2022, 6], to: [2022, 12], title: 'Junior Software Developer', short: 'Developer', place: 'HireMango, remote', when: 'June to December 2022', text: 'Fixed bugs, tested and reviewed code on web applications in an agile team.', pitch: 60 },
  { id: 'deb', track: 'Work', row: 0, from: [2023, 5], to: [2023, 7], title: 'Student Intern', short: 'Intern', place: 'Debswana Diamond Company', when: 'May to July 2023', text: 'Analysed security monitoring data, patched servers and produced security reports.', pitch: 63 },
  { id: 'kae', track: 'Work', row: 0, from: [2024, 6], to: [2026, 2], title: 'Software Developer, secure coding', short: 'Secure software developer', place: 'Kaelekae', when: 'June 2024 to February 2026', text: 'Hardened web applications against the OWASP Top 10, deployed identity and access platforms, and designed for the Data Protection Act from the start.', pitch: 53 },
  { id: 'ana', track: 'Work', row: 1, from: [2026, 3], to: [2026, 5], title: 'Cyber Security Analyst', short: 'Analyst', place: 'Abaricom', when: 'March to May 2026', text: 'Assessed vulnerabilities, ran a security monitoring proof of concept and presented the findings to management.', pitch: 65 },
  { id: 'eng', track: 'Work', row: 2, from: [2026, 6], to: [2026, 7], title: 'DevOps and Cloud Engineer', short: 'Engineer', place: 'Abaricom', when: 'June to July 2026', text: 'Brought single sign-on to production applications and moved production systems to a hardened server environment.', pitch: 68 },
  { id: 'lead', track: 'Work', row: 0, from: [2026, 8], to: [2026, 12], title: 'Team Lead, DevOps and Cloud', short: 'Team lead', place: 'Abaricom', when: 'August 2026 to now', text: 'Built the DevOps function from the ground up and now lead it. The team runs Azure and on-premise infrastructure, automated delivery and containerised services.', pitch: 72 },

  { id: 'bsc', track: 'Learning', row: 0, from: [2020, 8], to: [2024, 10], title: 'BSc Computer Science', short: 'BSc Computer Science', place: 'University of Botswana', when: 'August 2020 to October 2024', text: 'Graduated in the top three of the class, with a GPA of 4.3 out of 5. Final project: the security components of an educational web application.', pitch: 41 },
  { id: 'ora', track: 'Learning', row: 1, from: [2024, 11], to: [2024, 11], title: 'Oracle Certified Associate, WebLogic Server 12c', short: 'Oracle', place: 'Oracle', when: 'November 2024', text: 'Secure set-up, tuning and troubleshooting of server environments.', pitch: 70 },
  { id: 'cc', track: 'Learning', row: 0, from: [2025, 2], to: [2025, 2], title: 'Certified in Cybersecurity (CC)', short: 'CC', place: 'ISC2', when: 'February 2025', text: 'Security principles, incident response, access control, networks and operations.', pitch: 72 },
  { id: 'cysa', track: 'Learning', row: 1, from: [2025, 10], to: [2025, 10], title: 'Cybersecurity Analyst (CySA+)', short: 'CySA+', place: 'CompTIA', when: 'October 2025', text: 'Threat intelligence, threat hunting and vulnerability assessment.', pitch: 75 },
  { id: 'cloud', track: 'Learning', row: 0, from: [2026, 10], to: [2026, 10], title: 'Cloud+', short: 'Cloud+', place: 'CompTIA', when: 'October 2026', text: 'Cloud architecture, deployment, security and automation.', pitch: 77 },
  { id: 'ccar', track: 'Learning', row: 1, from: [2026, 12], to: [2026, 12], title: 'Claude Certified Architect, Professional', short: 'Claude Architect', place: 'Anthropic', when: 'December 2026', text: 'Designing production systems with Claude.', pitch: 80 },

  { id: 'afr', track: 'Community', row: 0, from: [2022, 1], to: [2022, 12], yearOnly: true, title: 'Team Africa, International Cybersecurity Challenge', short: 'Team Africa, Athens', place: 'Athens, Greece', when: '2022', text: 'One of two Batswana in the 15-member team representing Africa at the first edition of the competition.', pitch: 58 },
  { id: 'gdg', track: 'Community', row: 1, from: [2023, 1], to: [2023, 12], yearOnly: true, title: 'First Lead, Google Developer Groups on Campus', short: 'Google developer group', place: 'University of Botswana', when: '2023', text: 'Founded the community and grew it past 100 active members in its first academic year.', pitch: 61 },
  { id: 'clash', track: 'Community', row: 0, from: [2024, 1], to: [2024, 12], yearOnly: true, title: 'Vice Chair, Botswana Cyber Clash', short: 'Botswana Cyber Clash', place: 'With Serianu', when: '2024', text: 'Helped organise a national cybersecurity competition for university students and young enthusiasts.', pitch: 65 },
  { id: 'bill', track: 'Community', row: 0, from: [2025, 1], to: [2025, 12], yearOnly: true, title: 'Discussion Chair, Cybersecurity Bill', short: 'Cybersecurity Bill', place: 'Stakeholder engagement', when: '2025', text: 'Chaired discussions on the bill, now law, with more than 20 stakeholders from government, industry and academia.', pitch: 68 },
  { id: 'bits', track: 'Community', row: 1, from: [2025, 5], to: [2026, 12], title: 'Executive Council Member', short: 'Executive council, BITS', place: 'Botswana Information Technology Society', when: 'May 2025 to now', text: 'Works on ICT policy and youth programmes, and organises workshops that build IT skills.', pitch: 49 },
]
