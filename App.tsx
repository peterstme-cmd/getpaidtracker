import { useState } from "react";
import {
  ArrowRight,
  CalendarClock,
  Check,
  ChevronDown,
  Copy,
  FileSpreadsheet,
  MessageSquareWarning,
  Receipt,
  Shuffle,
  TrendingDown,
} from "lucide-react";

const TRACKER_LINK = "https://docs.google.com/spreadsheets/d/1Dq_yo0AiRlk-_a8-kDQJJ9m49nfFHwHFWE270GdMaho/edit?usp=sharing";
const CTA_TEXT = "Download Free 1-Page Invoice Tracker";

function CtaButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={TRACKER_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#059669] px-6 py-4 text-base font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 hover:shadow-emerald-700/25 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300 active:scale-[0.99] ${className}`}
    >
      {CTA_TEXT}
      <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
    </a>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-[#F8FAFC]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#059669] text-white">
            <Receipt className="h-4 w-4" aria-hidden />
          </span>
          <span className="text-base font-bold tracking-tight text-[#0F172A]">GetPaidTracker</span>
        </div>
        <a
          href={TRACKER_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-lg bg-[#059669] px-3.5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
        >
          <span className="sm:hidden">Free Tracker</span>
          <span className="hidden sm:inline">{CTA_TEXT}</span>
        </a>
      </div>
    </header>
  );
}

type Status = "Paid" | "Pending" | "Overdue";

const rows: { client: string; inv: string; amount: string; due: string; status: Status; follow: string }[] = [
  { client: "Northside Bakery", inv: "INV-1042", amount: "$1,250.00", due: "Jun 03", status: "Paid", follow: "—" },
  { client: "Alvarez Plumbing", inv: "INV-1045", amount: "$480.00", due: "Jun 21", status: "Pending", follow: "Jun 18" },
  { client: "Brightline Studio", inv: "INV-1038", amount: "$2,900.00", due: "May 28", status: "Overdue", follow: "Jun 01" },
  { client: "K. Osei Catering", inv: "INV-1047", amount: "$760.00", due: "Jun 25", status: "Pending", follow: "—" },
  { client: "Harbor Print Co.", inv: "INV-1033", amount: "$3,420.00", due: "May 15", status: "Overdue", follow: "May 29" },
];

const statusStyles: Record<Status, string> = {
  Paid: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Pending: "bg-amber-50 text-amber-700 ring-amber-600/20",
  Overdue: "bg-red-50 text-red-700 ring-red-600/20",
};
const dotStyles: Record<Status, string> = {
  Paid: "bg-emerald-500",
  Pending: "bg-amber-500",
  Overdue: "bg-red-500",
};

function TrackerMockup() {
  return (
    <div className="relative">
      <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-emerald-100/70 via-transparent to-slate-200/60 blur-2xl" />
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-4 w-4 text-[#059669]" aria-hidden />
            <span className="text-sm font-semibold text-[#0F172A]">1-Page Invoice Tracker</span>
          </div>
          <div className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3">Client Name</th>
                <th className="px-2 py-3">Invoice #</th>
                <th className="px-2 py-3 text-right">Amount</th>
                <th className="px-2 py-3">Due Date</th>
                <th className="px-2 py-3">Status</th>
                <th className="px-4 py-3">Last Follow-Up</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => (
                <tr key={r.inv} className={r.status === "Overdue" ? "bg-red-50/30" : ""}>
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-[#0F172A]">{r.client}</td>
                  <td className="px-2 py-3 text-slate-500">{r.inv}</td>
                  <td className="px-2 py-3 text-right font-medium tabular-nums text-[#0F172A]">{r.amount}</td>
                  <td className="whitespace-nowrap px-2 py-3 text-slate-600">{r.due}</td>
                  <td className="px-2 py-3">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${statusStyles[r.status]}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${dotStyles[r.status]}`} />
                      {r.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600">{r.follow}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-500">
          <span>Sample data</span>
          <span className="font-semibold text-red-600">2 overdue</span>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 md:pb-24 md:pt-20 lg:grid-cols-2 lg:gap-14">
      <div>
        <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold tracking-wider text-[#059669]">
          FREE TEMPLATE + FOLLOW-UP SCRIPTS
        </span>
        <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0F172A] sm:text-5xl">
          Stop Chasing Overdue Invoices Across Messy Spreadsheets.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#475569]">
          A simple 1-page invoice tracker and 3 copy-paste payment reminder scripts built for small suppliers and
          service owners—so you get paid on time without awkward follow-ups.
        </p>
        <div className="mt-8">
          <CtaButton className="w-full sm:w-auto" />
          <p className="mt-3 flex items-center gap-1.5 text-sm text-[#475569]">
            <Check className="h-4 w-4 text-[#059669]" aria-hidden />
            100% free. Instant access—no login required.
          </p>
        </div>
      </div>
      <TrackerMockup />
    </section>
  );
}

function Problem() {
  const cards = [
    {
      icon: Shuffle,
      title: "Shuffleed Tracking",
      body: "Payment dates live across WhatsApp chats, notebooks, and email threads.",
    },
    {
      icon: MessageSquareWarning,
      title: "Awkward Reminders",
      body: "Owners wait weeks to follow up because they don't know how to ask firmly without hurting client relationships.",
    },
    {
      icon: TrendingDown,
      title: "Hidden Cash Flow Gaps",
      body: "Without a clear overdue view, partial payments and old balances go unnoticed.",
    },
  ];
  return (
    <section className="border-y border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-[#059669]">Why Invoices Slip Through the Cracks</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#0F172A] sm:text-4xl">
            Most Late Payments Happen Because Follow-Ups Get Delayed.
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {cards.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-[#059669] ring-1 ring-emerald-100">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-bold text-[#0F172A]">{title}</h3>
              <p className="mt-2 leading-relaxed text-[#475569]">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Inside() {
  const bullets = [
    "6 clean columns: Client Name, Invoice #, Amount, Due Date, Status, Last Follow-Up",
    "Automatic overdue status visibility, so late invoices stand out at a glance",
    "A 5-minute weekly review workflow to keep follow-ups on schedule",
  ];
  const scripts = [
    {
      label: "Template 1",
      title: "Polite Pre-Due Nudge",
      tone: "Friendly",
      toneStyle: "bg-emerald-50 text-emerald-700",
      text: "Hi [Client Name], quick reminder that invoice [Invoice #] for [Amount] is due on [Due Date]. Let me know if you need anything from me. Thank you!",
    },
    {
      label: "Template 2",
      title: "Firm 3-Day Overdue Reminder",
      tone: "Firm",
      toneStyle: "bg-amber-50 text-amber-700",
      text: "Hi [Client Name], invoice [Invoice #] for [Amount] was due 3 days ago. Please confirm when I can expect payment. Happy to resend the invoice if needed.",
    },
    {
      label: "Template 3",
      title: "14-Day Escalation Check-In",
      tone: "Escalation",
      toneStyle: "bg-red-50 text-red-700",
      text: "Hi [Client Name], invoice [Invoice #] for [Amount] is now 14 days overdue. Please send payment or a date you can commit to this week so we can settle it.",
    },
  ];
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-wider text-[#059669]">What's Inside the Free Resource</p>
        <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#0F172A] sm:text-4xl">
          Everything You Need in One Simple Sheet
        </h2>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 lg:col-span-2">
          <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-bold uppercase tracking-wide text-slate-600">Part A</span>
          <h3 className="mt-4 text-xl font-bold text-[#0F172A]">The 1-Page Invoice Tracker</h3>
          <ul className="mt-5 space-y-4">
            {bullets.map((b) => (
              <li key={b} className="flex gap-3 text-[#475569]">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#059669] text-white">
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                </span>
                <span className="leading-relaxed">{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-7 lg:col-span-3">
          <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-bold uppercase tracking-wide text-slate-600">Part B</span>
          <h3 className="mt-4 text-xl font-bold text-[#0F172A]">3 Copy-Paste Follow-Up Scripts</h3>
          <div className="mt-5 space-y-3">
            {scripts.map((s) => (
              <div key={s.label} className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{s.label}</p>
                    <p className="font-bold text-[#0F172A]">{s.title}</p>
                  </div>
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.toneStyle}`}>
                    <Copy className="h-3 w-3" aria-hidden />
                    {s.tone}
                  </span>
                </div>
                <p className="mt-3 border-l-2 border-slate-300 pl-3 text-sm italic leading-relaxed text-[#475569]">
                  “{s.text}”
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center">
        <CtaButton className="w-full sm:w-auto" />
        <p className="mt-3 text-sm text-[#475569]">100% free. Instant access—no login required.</p>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: 1, title: "Make a Free Copy", body: "Open the template link and save your own copy in one click." },
    { n: 2, title: "Log Open Invoices", body: "Add your pending bills in under 5 minutes." },
    { n: 3, title: "Copy, Paste & Send", body: "Use the built-in scripts whenever an invoice hits its follow-up date." },
  ];
  return (
    <section className="border-y border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-[#059669]">How It Works</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#0F172A] sm:text-4xl">
            Set Up in 3 Simple Steps
          </h2>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="relative">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-lg font-bold text-white">
                  {s.n}
                </span>
                {s.n < 3 && <span className="hidden h-px flex-1 bg-slate-200 md:block" aria-hidden />}
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#0F172A]">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-[#475569]">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const items = [
    {
      q: "Is this really free?",
      a: "Yes. It is a free, ready-to-use spreadsheet template created to help small businesses simplify payment tracking.",
    },
    { q: "Do I need special accounting software?", a: "No. It works directly in Google Sheets or Microsoft Excel." },
    {
      q: "Are the follow-up scripts customizable?",
      a: "Yes—just fill in the client name, invoice number, and amount, then send via email or WhatsApp.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-3xl px-5 py-16 md:py-24">
      <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
        Quick Questions
      </h2>
      <div className="mt-10 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {items.map((it, i) => {
          const isOpen = open === i;
          return (
            <div key={it.q}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-[#0F172A] transition hover:bg-slate-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-emerald-300"
                >
                  {it.q}
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    aria-hidden
                  />
                </button>
              </h3>
              <div
                id={`faq-${i}`}
                className={`grid transition-all duration-200 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-5 leading-relaxed text-[#475569]">{it.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 md:pb-24">
      <div className="relative overflow-hidden rounded-3xl bg-[#0F172A] px-6 py-14 text-center text-white sm:px-12 md:py-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-2xl">
          <CalendarClock className="mx-auto h-9 w-9 text-emerald-400" aria-hidden />
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            Get Your Invoice Tracking Organized in 5 Minutes.
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Grab the free 1-page tracker and copy-paste follow-up scripts today.
          </p>
          <div className="mt-8">
            <CtaButton className="w-full sm:w-auto" />
          </div>
          <p className="mt-3 text-sm text-slate-400">100% free. Instant access—no login required.</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-8 text-sm text-[#475569] sm:flex-row">
        <span className="font-semibold text-[#0F172A]">GetPaidTracker</span>
        <span>Built for small business owners and suppliers.</span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Header />
      <main>
        <Hero />
        <Problem />
        <Inside />
        <HowItWorks />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
