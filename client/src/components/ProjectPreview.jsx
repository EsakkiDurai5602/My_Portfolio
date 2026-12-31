import {
  ShieldCheck,
  Clock,
  Lock,
  MailCheck,
  BookOpen,
  UtensilsCrossed,
  QrCode,
  ArrowRightLeft,
  CheckCircle2,
  Activity,
} from 'lucide-react';
import placetrackShot from '../assets/screenshots/placetrack-live.webp';
import edkartShot from '../assets/screenshots/edkart-live.webp';
import portfolioGenShot from '../assets/screenshots/portfolio-gen-live.webp';

const REAL_SHOTS = {
  placetrack: { src: placetrackShot, label: 'campus-placement-tracker.amplify.app' },
  edkart: { src: edkartShot, label: 'edkart-shop.duckdns.org/welcome' },
  'portfolio-gen': {
    src: portfolioGenShot,
    label: 'esakkidurai5602.github.io/Portfolio_Generator_MERN_stack/',
  },
};

const VisualPreviewBadge = () => (
  <span className="absolute top-3 right-3 z-10 rounded-full border border-white/60 bg-slate-900/75 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white uppercase backdrop-blur-sm">
    Visual Preview
  </span>
);

const CssPreviewFrame = ({ type }) => {
  switch (type) {
    case 'banking':
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-slate-900 via-[#0d1c36] to-slate-950 p-4 text-white flex flex-col justify-between">
          <VisualPreviewBadge />
          <div className="flex items-center justify-between text-[11px] text-slate-300">
            <span className="inline-flex items-center gap-1.5 font-semibold text-cyan-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Dual-Portal Banking
            </span>
            <span className="font-mono text-[10px] text-emerald-300">JWT + Email OTP</span>
          </div>

          <div className="my-2 grid grid-cols-3 gap-2">
            <div className="rounded-xl bg-white/5 border border-white/10 p-2.5">
              <p className="text-[10px] text-slate-400">Account A</p>
              <p className="font-mono text-xs font-bold text-white mt-0.5">Debit</p>
            </div>
            <div className="rounded-xl bg-blue-500/15 border border-blue-400/30 p-2.5 flex flex-col items-center justify-center">
              <ArrowRightLeft className="h-4 w-4 text-cyan-300" />
              <p className="font-mono text-[9px] text-cyan-200 mt-1">@Transactional</p>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-2.5">
              <p className="text-[10px] text-slate-400">Account B</p>
              <p className="font-mono text-xs font-bold text-white mt-0.5">Credit</p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
            <span className="rounded-md bg-emerald-500/15 border border-emerald-400/30 px-2 py-1 text-emerald-300">
              ACID Rollback Safe
            </span>
            <span className="rounded-md bg-white/10 px-2 py-1 text-slate-300">
              Nginx 10 rps Limit
            </span>
          </div>
        </div>
      );

    case 'smart-campus':
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#eef6ff] via-[#f4f8ff] to-[#ede9fe] dark:from-[#0c1930] dark:via-[#0f1f3c] dark:to-[#1a1839] p-4 flex flex-col justify-between">
          <VisualPreviewBadge />
          <div className="flex items-center gap-2 text-[11px] font-semibold text-blue-700 dark:text-cyan-300">
            <Activity className="h-3.5 w-3.5" />
            <span>SLA Compliance Monitor</span>
          </div>

          <div className="grid grid-cols-3 gap-2 my-2">
            {[
              { label: 'High', time: '48h SLA', color: 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-300' },
              { label: 'Medium', time: '72h SLA', color: 'border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-300' },
              { label: 'Low', time: '120h SLA', color: 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300' },
            ].map((tier) => (
              <div key={tier.label} className={`rounded-xl border p-2 text-center ${tier.color}`}>
                <Clock className="h-3.5 w-3.5 mx-auto mb-1" />
                <p className="text-[10px] font-bold">{tier.label}</p>
                <p className="font-mono text-[9px] opacity-85">{tier.time}</p>
              </div>
            ))}
          </div>

          <div className="flex items-end gap-1.5 h-8 px-1">
            {[42, 68, 55, 86, 72, 92, 64, 78].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t-md ${
                  i % 2 === 0
                    ? 'bg-gradient-to-t from-blue-600 to-cyan-400'
                    : 'bg-gradient-to-t from-violet-600 to-indigo-400'
                } opacity-80`}
              />
            ))}
          </div>
        </div>
      );

    case 'namma-coach':
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-sky-50 dark:from-[#0b1f24] dark:via-[#0d1a2c] dark:to-[#10203a] p-4 flex flex-col justify-between">
          <VisualPreviewBadge />
          <div className="flex items-center gap-2 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
            <MailCheck className="h-3.5 w-3.5" />
            <span>Mentor Auth & OTP Flow</span>
          </div>

          <div className="space-y-2 my-2">
            {[
              { step: '01', label: 'POST /register → Hashed 6-digit OTP' },
              { step: '02', label: 'Resend API + SMTP Fallback Delivery' },
              { step: '03', label: 'Rate-Limited JWT Session & Reset' },
            ].map((item) => (
              <div
                key={item.step}
                className="flex items-center gap-2 rounded-lg border border-slate-200/80 bg-white/90 px-2.5 py-1.5 text-[10px] font-mono text-slate-700 dark:border-slate-700/70 dark:bg-slate-900/80 dark:text-slate-200"
              >
                <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-bold text-emerald-700 dark:text-emerald-300">
                  {item.step}
                </span>
                <span className="truncate">{item.label}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1">
              <Lock className="h-3 w-3 text-blue-500" />
              bcrypt + MySQL
            </span>
            <span className="font-mono">PM2 · Nginx</span>
          </div>
        </div>
      );

    case 'aura-olive':
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#141716] via-[#1c2320] to-[#0f1412] p-4 text-white flex flex-col justify-between">
          <VisualPreviewBadge />
          <div className="flex items-center justify-between text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              4-Zone Floor Plan
            </span>
            <span className="text-[10px] text-slate-300">Supabase RLS</span>
          </div>

          <div className="grid grid-cols-4 gap-2 my-2">
            {[
              { code: 'T-01', state: 'bg-emerald-500/25 border-emerald-400/50 text-emerald-300' },
              { code: 'T-02', state: 'bg-amber-500/25 border-amber-400/60 text-amber-200' },
              { code: 'T-03', state: 'bg-emerald-500/25 border-emerald-400/50 text-emerald-300' },
              { code: 'T-04', state: 'bg-rose-500/25 border-rose-400/50 text-rose-300' },
              { code: 'V-01', state: 'bg-emerald-500/25 border-emerald-400/50 text-emerald-300' },
              { code: 'V-02', state: 'bg-rose-500/25 border-rose-400/50 text-rose-300' },
              { code: 'R-01', state: 'bg-emerald-500/25 border-emerald-400/50 text-emerald-300' },
              { code: 'R-02', state: 'bg-emerald-500/25 border-emerald-400/50 text-emerald-300' },
            ].map((t) => (
              <div
                key={t.code}
                className={`rounded-lg border py-1.5 text-center font-mono text-[10px] font-semibold ${t.state}`}
              >
                {t.code}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-300">
            <span className="inline-flex items-center gap-1">
              <QrCode className="h-3.5 w-3.5 text-amber-300" />
              QR Dining Pass
            </span>
            <span className="font-mono text-emerald-300">Available · Selected · Reserved</span>
          </div>
        </div>
      );

    case 'booksky':
    default:
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-[#121933] dark:via-[#0d172c] dark:to-[#0f2230] p-4 flex flex-col justify-between">
          <VisualPreviewBadge />
          <div className="flex items-center gap-2 text-[11px] font-semibold text-indigo-700 dark:text-cyan-300">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Rich-Text Writing Studio</span>
          </div>

          <div className="grid grid-cols-12 gap-2 my-2 flex-1 items-stretch">
            <div className="col-span-4 rounded-lg border border-indigo-100 bg-white/90 p-2 space-y-1.5 dark:border-slate-700/70 dark:bg-slate-900/80">
              <div className="h-2 w-3/4 rounded bg-indigo-200 dark:bg-indigo-500/40" />
              <div className="h-1.5 w-full rounded bg-slate-200 dark:bg-slate-700" />
              <div className="h-1.5 w-5/6 rounded bg-slate-200 dark:bg-slate-700" />
              <div className="h-1.5 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
            </div>
            <div className="col-span-8 rounded-lg border border-indigo-100 bg-white/95 p-2.5 space-y-1.5 dark:border-slate-700/70 dark:bg-slate-900/85">
              <div className="flex gap-1.5 pb-1 border-b border-slate-100 dark:border-slate-800 text-[9px] font-bold text-slate-500">
                <span>B</span>
                <span className="italic">I</span>
                <span className="underline">U</span>
                <span className="ml-auto font-mono text-indigo-600 dark:text-cyan-400">PDF / TXT</span>
              </div>
              <div className="h-2 w-2/3 rounded bg-slate-700/75 dark:bg-slate-200/75" />
              <div className="h-1.5 w-full rounded bg-slate-200 dark:bg-slate-700" />
              <div className="h-1.5 w-11/12 rounded bg-slate-200 dark:bg-slate-700" />
              <div className="h-1.5 w-4/5 rounded bg-slate-200 dark:bg-slate-700" />
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Offline-first LocalStorage Autosave</span>
          </div>
        </div>
      );
  }
};

const ProjectPreview = ({ project, tall = false }) => {
  const real = project.hasRealScreenshot ? REAL_SHOTS[project.screenshotKey] : null;
  const heightClass = tall ? 'h-56 sm:h-72 lg:h-[310px]' : 'h-48 sm:h-52';

  if (real) {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white dark:bg-slate-900 shadow-sm ${
          tall ? 'flex flex-col' : ''
        }`}
      >
        {/* Minimal Browser Chrome */}
        <div className="flex items-center gap-2 border-b border-slate-200/70 bg-slate-50/90 px-3 py-2 dark:border-slate-800 dark:bg-slate-900/95">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <div className="ml-2 truncate rounded-md bg-white px-2.5 py-0.5 font-mono text-[10px] text-slate-500 border border-slate-200/70 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700/70">
            {real.label}
          </div>
          <span className="ml-auto hidden sm:inline-flex flex-shrink-0 whitespace-nowrap items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:border-emerald-400/25 dark:text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Live Capture
          </span>
        </div>

        <div className={`relative w-full overflow-hidden ${heightClass}`}>
          <img
            src={real.src}
            alt={`Live application screenshot of ${project.name}`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-700/70 shadow-sm ${heightClass}`}
    >
      <CssPreviewFrame type={project.previewType} />
    </div>
  );
};

export default ProjectPreview;
