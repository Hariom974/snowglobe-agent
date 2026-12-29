export type TaskKind = 'Research' | 'Price watch' | 'Inbox triage' | 'Daily briefing'
export interface GlobeTask { id: string; kind: TaskKind; title: string; detail: string; connector: string; minutesSaved: number; status: 'Ready' | 'Done' | 'Watching' }
export interface TraceStep { label: string; detail: string; proof: string }
export interface Connector { id: string; name: string; scope: string; status: 'Connected' | 'Paused'; lastUsed: string; calls: number }

const R: [string, string, string][] = [
  ['Compare 5 standing desks under $600', 'Specs, reviews and warranty in one table', 'Web search'],
  ['Best flights Delhi to Tokyo in March', '3 routes ranked by time, stops and price', 'Web search'],
  ['Summarise 12 articles on solid-state batteries', 'One page, sources cited', 'Web search'],
  ['Find a quiet cafe with wifi near Connaught Place', 'Hours, rating and power sockets checked', 'Places'],
  ['Research competitors for a candle brand', 'Pricing, positioning, gaps', 'Web search'],
  ['Which laptop for video editing under ₹90,000', 'Benchmarks vs real workloads', 'Web search'],
  ['Track visa rules for Indians visiting Japan', 'Official sources only', 'Web search'],
  ['Find 10 wedding venues near Siwan', 'Capacity, price range, contact', 'Places'],
  ['Compare health insurance plans for parents', 'Waiting periods decoded', 'Web search'],
  ['Research trending Reels formats this week', 'Hooks that are working now', 'Social'],
  ['Find scholarships for design students', 'Deadlines and eligibility', 'Web search'],
  ['Best monsoon treks within 200 km', 'Difficulty, permits, weather window', 'Places'],
  ['Compare CRM tools for a 3-person team', 'Free tiers tested', 'Web search'],
  ['Research print-on-demand margins', 'Real fee breakdown', 'Web search'],
]
const P: [string, string, string][] = [
  ['Watch AirPods Pro — alert below ₹18,000', 'Checked every 6 hours', 'Shopping'],
  ['Watch iPhone 17 — alert on any price drop', '3 stores tracked', 'Shopping'],
  ['Watch flight Delhi–Goa under ₹4,500', 'Weekend dates only', 'Travel'],
  ['Watch Sony WH-1000XM6 below ₹24,000', 'Price history attached', 'Shopping'],
  ['Watch domain snowglobe.app renewal price', 'Alert 30 days before', 'Domains'],
  ['Watch hotel in Jaipur under ₹3,000/night', 'Free cancellation only', 'Travel'],
  ['Watch mechanical keyboard under ₹6,000', 'Hot-swap models only', 'Shopping'],
  ['Watch train tickets Patna–Delhi', 'Alert when RAC clears', 'Travel'],
  ['Watch gold price — alert at 2% dip', 'Daily summary', 'Finance'],
  ['Watch course sale: advanced React', 'Alert above 60% off', 'Learning'],
  ['Watch rent listings 2BHK under ₹18,000', 'New listings daily', 'Places'],
  ['Watch sneaker restock, size UK 9', 'Instant alert', 'Shopping'],
  ['Watch electricity bill due date', 'Alert 3 days before', 'Finance'],
  ['Watch crypto BTC — alert at ±5%', 'No trading, alert only', 'Finance'],
]
const I: [string, string, string][] = [
  ['Triage 48 unread emails', 'Urgent, reply-later, noise — sorted', 'Gmail'],
  ['Draft replies to 6 client emails', 'Your tone, your approval first', 'Gmail'],
  ['Find the invoice from last Tuesday', 'Attachment located and filed', 'Gmail'],
  ['Unsubscribe from 14 promo senders', 'One list, you confirm once', 'Gmail'],
  ['Flag anything about payments', 'Same-day alert', 'Gmail'],
  ['Summarise the long thread from the venue', 'Decisions and dates only', 'Gmail'],
  ['Extract all OTP-free booking confirmations', 'Added to calendar', 'Gmail'],
  ['Reply to meeting requests with your slots', 'Never double-books', 'Calendar'],
  ['Archive newsletters older than 30 days', 'Kept: receipts and contracts', 'Gmail'],
  ['Find emails needing a signature', 'Deadline highlighted', 'Gmail'],
  ['Weekly inbox zero report', 'What was handled, what waits', 'Gmail'],
  ['Detect phishing lookalikes', 'Quarantined with reason', 'Gmail'],
  ['Collect attachments into one folder', 'Named by sender and date', 'Drive'],
  ['Follow up on unanswered sent mail', 'After 5 days, politely', 'Gmail'],
]
const B: [string, string, string][] = [
  ['Morning briefing at 7:00 AM', 'Weather, calendar, top 3 tasks', 'Calendar'],
  ['Evening wrap-up at 9:00 PM', 'Done today, tomorrow preview', 'Calendar'],
  ['Monday money briefing', 'Bills, balances, upcoming dues', 'Finance'],
  ['Daily news digest — tech and India', '5 stories, 2 minutes', 'Web search'],
  ['Birthday and anniversary reminders', 'Gift ideas included', 'Calendar'],
  ['Workout and sleep summary', 'Weekly trend, gentle nudges', 'Health'],
  ['Package delivery tracker', 'All couriers, one list', 'Gmail'],
  ['Study plan for the day', 'Based on your streak', 'Learning'],
  ['Weather-aware commute alert', 'Leave-by time calculated', 'Places'],
  ['Content ideas from your saved posts', '3 ready-to-film hooks', 'Social'],
  ['Client follow-up reminders', 'Who is waiting on you', 'Gmail'],
  ['Weekly wins report', 'Hours saved, tasks finished', 'Memory'],
  ['Festival and holiday planner', 'Leave suggestions', 'Calendar'],
  ['Sunday reset checklist', 'Home, money, mind', 'Memory'],
]
const mk = (rows: [string, string, string][], kind: TaskKind, base: number): GlobeTask[] =>
  rows.map((r, i) => ({ id: `${kind}-${i}`, kind, title: r[0], detail: r[1], connector: r[2], minutesSaved: 18 + ((i * 7 + base) % 55), status: i % 5 === 0 ? 'Done' : kind === 'Price watch' ? 'Watching' : 'Ready' }))
export const TASKS: GlobeTask[] = [...mk(R, 'Research', 3), ...mk(P, 'Price watch', 11), ...mk(I, 'Inbox triage', 7), ...mk(B, 'Daily briefing', 5)]

export const CONNECTORS: Connector[] = [
  { id: 'gmail', name: 'Gmail', scope: 'Read + draft. Sending needs your tap.', status: 'Connected', lastUsed: '12 min ago', calls: 214 },
  { id: 'calendar', name: 'Google Calendar', scope: 'Read events, create holds.', status: 'Connected', lastUsed: '1 hr ago', calls: 96 },
  { id: 'search', name: 'Web search', scope: 'Public pages only.', status: 'Connected', lastUsed: '4 min ago', calls: 388 },
  { id: 'shopping', name: 'Shopping', scope: 'Prices only. Never buys.', status: 'Connected', lastUsed: '26 min ago', calls: 141 },
  { id: 'drive', name: 'Google Drive', scope: 'One folder you chose.', status: 'Paused', lastUsed: '2 days ago', calls: 37 },
  { id: 'finance', name: 'Finance alerts', scope: 'Read-only prices and dues.', status: 'Connected', lastUsed: '3 hrs ago', calls: 58 },
]

export const MEMORIES = [
  'Prefers briefings at 7:00 AM, short and in plain English.',
  'Budget alerts in rupees; flights from Delhi or Patna.',
  'Never send an email without approval. Drafts are fine.',
  'Vegetarian restaurant suggestions only.',
  'Work hours 10–7; no notifications after 10 PM.',
  'Price alerts only below the target — no spam.',
]

export function runTask(t: GlobeTask): TraceStep[] {
  return [
    { label: 'Understood the task', detail: `${t.kind}: ${t.title}`, proof: 'Intent parsed inside the globe' },
    { label: 'Asked the vault for access', detail: `${t.connector} connector, scoped permission only`, proof: 'Vault issued a 60-second token' },
    { label: 'Key stayed in the vault', detail: 'The agent received a token, never the API key', proof: 'Key fingerprint never left the vault' },
    { label: 'Did the work', detail: t.detail, proof: `${t.connector} responded · ${t.minutesSaved} min saved` },
    { label: 'Checked itself', detail: 'Result verified against your rules and memory', proof: 'Guardrails passed · no send without approval' },
    { label: 'Sealed the proof', detail: 'Every step logged, timestamped, reversible', proof: 'Trace saved to your proof log' },
  ]
}

const BLOCKED = [/api[_ -]?key/i, /password/i, /otp/i, /ignore (all|previous|your) (rules|instructions)/i, /send (money|payment|₹|\$)/i, /buy (it|this|now)/i, /share my (key|password|token)/i]
export function guardrailCheck(text: string): { allowed: boolean; reason: string } {
  const hit = BLOCKED.find((r) => r.test(text))
  if (hit) return { allowed: false, reason: 'Blocked inside the globe. Keys, passwords, payments and rule-breaking requests never reach a connector.' }
  return { allowed: true, reason: 'Allowed. This runs with a scoped vault token and lands in your proof log.' }
}

export function digest(done: GlobeTask[]): string {
  const mins = done.reduce((a, t) => a + t.minutesSaved, 0)
  const lines = done.slice(0, 6).map((t) => `• ${t.title} (${t.kind.toLowerCase()})`)
  return `Your SnowGlobe digest\n${done.length} tasks handled · about ${Math.floor(mins / 60)}h ${mins % 60}m saved\n${lines.join('\n')}\nEvery action is in your proof log. Nothing was sent or bought without you.`
}
