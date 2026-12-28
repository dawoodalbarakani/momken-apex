import {
  Activity,
  ArrowLeft,
  ArrowUpLeft,
  Blocks,
  Box,
  Braces,
  ChartNoAxesCombined,
  CircleHelp,
  Clock3,
  Command,
  Database,
  FileCode2,
  FolderKanban,
  Gauge,
  LayoutDashboard,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  Workflow,
} from 'lucide-react';

const applications = [
  { name: 'إدارة الموارد البشرية', detail: 'بوابة الموظفين والطلبات', status: 'منشور', pages: 18, updated: 'قبل 12 دقيقة', icon: UsersIcon },
  { name: 'إدارة الأصول الثابتة', detail: 'الأصول والإهلاك والعهد', status: 'مسودة', pages: 24, updated: 'قبل ساعتين', icon: Box },
  { name: 'المشتريات والمخزون', detail: 'الطلبات والموردون والمستودعات', status: 'منشور', pages: 12, updated: 'أمس', icon: Database },
];

function UsersIcon() {
  return <FolderKanban size={19} />;
}

const navigation = [
  { label: 'نظرة عامة', icon: LayoutDashboard, active: true },
  { label: 'تطبيقاتي', icon: Blocks },
  { label: 'مصادر البيانات', icon: Database },
  { label: 'مساحات العمل', icon: FolderKanban },
  { label: 'سير العمل', icon: Workflow },
];

export default function HomePage() {
  return (
    <main className="min-h-screen p-4 md:p-7">
      <div className="mx-auto flex max-w-[1440px] gap-6">
        <aside className="hidden w-64 shrink-0 flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 lg:flex">
          <div className="mb-8 flex items-center gap-3 px-2 pt-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300"><Blocks size={22} /></div>
            <div><div className="text-base font-bold tracking-wide">MOMKEN <span className="text-blue-300">APEX</span></div><div className="mt-0.5 text-[11px] text-[var(--muted)]">منصة تطوير التطبيقات</div></div>
          </div>
          <div className="mb-3 px-3 text-[10px] font-semibold tracking-[0.18em] text-slate-500">مساحة العمل</div>
          <div className="mb-6 flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-raised)] p-3">
            <div><div className="text-sm font-semibold">Momken Enterprise</div><div className="mt-1 text-[11px] text-[var(--muted)]">مساحة العمل الرئيسية</div></div>
            <ArrowLeft size={15} className="text-slate-500" />
          </div>
          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              return <a key={item.label} href="#" className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${item.active ? 'bg-[var(--accent-soft)] font-semibold text-blue-200' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}><Icon size={17} />{item.label}</a>;
            })}
          </nav>
          <div className="mb-3 mt-8 px-3 text-[10px] font-semibold tracking-[0.18em] text-slate-500">الإدارة</div>
          <nav className="space-y-1">
            <a href="#" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-400 hover:bg-white/5"><ShieldCheck size={17} />الأمان والصلاحيات</a>
            <a href="#" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-400 hover:bg-white/5"><Settings2 size={17} />الإعدادات</a>
          </nav>
          <div className="mt-auto rounded-xl border border-[var(--border)] bg-[var(--surface-raised)] p-3">
            <div className="flex items-center gap-2 text-xs font-semibold"><CircleHelp size={15} className="text-blue-300" /> مركز المساعدة</div>
            <p className="mt-2 text-[11px] leading-5 text-[var(--muted)]">اكتشف طريقة بناء تطبيقك الأول باستخدام المصمم المرئي.</p>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-blue-300 lg:hidden"><Blocks size={20} /></div>
              <div><div className="text-xs text-[var(--muted)]">مساحة العمل / نظرة عامة</div><h1 className="mt-1 text-2xl font-bold tracking-tight">مرحباً بك في Momken APEX</h1></div>
            </div>
            <div className="flex items-center gap-2">
              <button aria-label="بحث" className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5 text-slate-400 hover:text-white"><Search size={17} /></button>
              <button className="flex items-center gap-2 rounded-xl bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 hover:bg-blue-400"><Plus size={16} /> تطبيق جديد</button>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-300/20 bg-blue-400/15 text-sm font-bold text-blue-200">م</div>
            </div>
          </header>

          <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: 'إجمالي التطبيقات', value: '12', note: 'ضمن مساحة العمل', icon: Blocks },
              { label: 'التطبيقات المنشورة', value: '08', note: 'جاهزة للاستخدام', icon: Gauge },
              { label: 'مصادر البيانات', value: '05', note: 'اتصالات نشطة', icon: Database },
              { label: 'عمليات هذا الشهر', value: '2.4k', note: 'زيادة 18% عن السابق', icon: Activity },
            ].map((item) => {
              const Icon = item.icon;
              return <article key={item.label} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"><div className="flex items-center justify-between"><span className="text-xs text-[var(--muted)]">{item.label}</span><span className="rounded-lg bg-[var(--accent-soft)] p-2 text-blue-300"><Icon size={17} /></span></div><div className="mt-4 text-3xl font-bold tracking-tight">{item.value}</div><div className="mt-1 text-[11px] text-slate-500">{item.note}</div></article>;
            })}
          </div>

          <div className="mb-7 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
            <section className="overflow-hidden rounded-2xl border border-blue-300/15 bg-gradient-to-br from-blue-500/15 via-[var(--surface)] to-[var(--surface)] p-6 md:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-xl"><div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-3 py-1 text-[11px] text-blue-200"><Command size={13} /> بيئة التطوير المرئي</div><h2 className="text-2xl font-bold leading-relaxed">حوّل أفكارك إلى تطبيقات أعمال متكاملة</h2><p className="mt-2 text-sm leading-7 text-slate-400">صمّم الصفحات، اربط البيانات، وأنشئ سير العمل من مساحة تطوير موحدة.</p><button className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-400">ابدأ بناء تطبيقك <ArrowUpLeft size={16} /></button></div>
                <div className="hidden h-32 w-32 items-center justify-center rounded-3xl border border-blue-300/20 bg-blue-400/10 text-blue-200 md:flex"><Braces size={54} strokeWidth={1.2} /></div>
              </div>
            </section>
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="flex items-center justify-between"><h2 className="font-semibold">نشاط المنصة</h2><span className="text-[11px] text-[var(--muted)]">آخر 7 أيام</span></div>
              <div className="mt-6 flex h-24 items-end gap-2" aria-label="رسم توضيحي للنشاط الأسبوعي">
                {[34, 55, 43, 76, 59, 88, 68].map((height, index) => <div key={index} className="flex-1 rounded-t-md bg-gradient-to-t from-blue-600/60 to-sky-300/80" style={{ height: `${height}%` }} />)}
              </div>
              <div className="mt-3 flex justify-between text-[10px] text-slate-500"><span>الأحد</span><span>الثلاثاء</span><span>الخميس</span><span>السبت</span></div>
              <div className="mt-5 flex items-center gap-2 border-t border-[var(--border)] pt-4 text-xs text-emerald-300"><Activity size={14} /> المنصة تعمل بصورة طبيعية</div>
            </section>
          </div>

          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] p-5"><div><h2 className="font-semibold">تطبيقات مساحة العمل</h2><p className="mt-1 text-xs text-[var(--muted)]">تابع تطبيقاتك وواصل تطويرها</p></div><a href="#" className="text-xs font-semibold text-blue-300 hover:text-blue-200">عرض جميع التطبيقات</a></div>
            <div className="divide-y divide-[var(--border)]">
              {applications.map((app) => {
                const Icon = app.icon;
                return <div key={app.name} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 transition hover:bg-white/[0.025]"><div className="flex min-w-0 items-center gap-3"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-raised)] text-blue-300"><Icon size={19} /></div><div className="min-w-0"><div className="truncate text-sm font-semibold">{app.name}</div><div className="mt-1 truncate text-xs text-[var(--muted)]">{app.detail}</div></div></div><div className="flex items-center gap-5 text-xs text-[var(--muted)]"><span className="hidden sm:inline">{app.pages} صفحة</span><span className="hidden md:inline">{app.updated}</span><span className={`rounded-full px-2.5 py-1 text-[10px] ${app.status === 'منشور' ? 'bg-emerald-400/10 text-emerald-300' : 'bg-amber-400/10 text-amber-300'}`}>{app.status}</span><button aria-label={`فتح ${app.name}`} className="rounded-lg p-2 text-slate-500 hover:bg-white/5 hover:text-white"><ArrowLeft size={16} /></button></div></div>;
              })}
            </div>
          </section>
          <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 px-1 text-[10px] text-slate-600"><span>Momken APEX · منصة مستقلة لتطوير تطبيقات المؤسسات</span><span className="flex items-center gap-1"><Clock3 size={12} /> بيئة التطوير · الإصدار التأسيسي</span></footer>
        </section>
      </div>
    </main>
  );
}
