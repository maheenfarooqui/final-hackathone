// Sirf dikhane ke liye dummy dashboard (screen readers ke liye hidden)
const bars = [
  [40, 22], [62, 34], [30, 52], [74, 28], [48, 60], [36, 44], [66, 30], [52, 70],
];

function MiniStat({ label, value, dark }) {
  return (
    <div className={dark ? "rounded-md bg-gradient-to-br from-navy-800 to-navy-950 p-3 text-white" : "rounded-md bg-white p-3 shadow-card"}>
      <p className={dark ? "text-[10px] font-semibold text-navy-100" : "text-[10px] font-semibold text-muted"}>{label}</p>
      <p className="mt-2 text-lg font-extrabold">{value}</p>
    </div>
  );
}

export default function HeroPreview() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-xl">
      <div className="absolute -right-6 -top-8 size-44 rounded-full bg-brand-500 sm:-right-10 sm:size-56" />

      <div className="relative flex overflow-hidden rounded-xl bg-mist-50 shadow-lift ring-1 ring-navy-900/5">
        <div className="hidden w-28 shrink-0 bg-navy-800 p-4 sm:block">
          <div className="mx-auto grid size-12 place-items-center rounded-full bg-navy-950">
            <span className="size-7 rounded-full bg-white" />
          </div>
          <p className="mt-3 text-center text-[10px] font-extrabold tracking-wide text-white">JOHN DOE</p>
          <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
            {["Overview", "Products", "Orders", "Messages"].map((n, i) => (
              <p key={n} className={i === 0 ? "text-[11px] font-semibold text-brand-500" : "text-[11px] font-semibold text-navy-100"}>
                {n}
              </p>
            ))}
          </div>
        </div>

        <div className="min-w-0 flex-1 p-4 sm:p-5">
          <p className="text-sm font-bold text-navy-900">Dashboard Admin</p>

          <div className="mt-3 grid grid-cols-3 gap-2.5">
            <MiniStat dark label="Revenue" value="Rs 84k" />
            <MiniStat label="Orders" value="236" />
            <MiniStat label="Products" value="48" />
          </div>

          <div className="mt-3 grid grid-cols-[1fr_auto] gap-2.5">
            <div className="rounded-md bg-white p-3 shadow-card">
              <p className="text-[10px] font-semibold text-muted">Orders per month</p>
              <div className="mt-3 flex h-24 items-end gap-1.5">
                {bars.map(([a, b], i) => (
                  <div key={i} className="flex h-full flex-1 items-end gap-0.5">
                    <span className="w-full rounded-sm bg-brand-500" style={{ height: `${a}%` }} />
                    <span className="w-full rounded-sm bg-navy-800" style={{ height: `${b}%` }} />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex w-24 flex-col items-center justify-center gap-2 rounded-md bg-white p-3 shadow-card">
              <div className="relative size-16">
                <svg viewBox="0 0 36 36" className="size-full -rotate-90">
                  <circle cx="18" cy="18" r="14" fill="none" stroke="#1b3d66" strokeWidth="5" />
                  <circle cx="18" cy="18" r="14" fill="none" stroke="#f7a21b" strokeWidth="5" strokeDasharray="39.6 88" />
                </svg>
                <span className="absolute inset-0 grid place-items-center text-[11px] font-extrabold text-navy-900">45%</span>
              </div>
              <p className="text-[9px] font-semibold text-muted">Delivered</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
