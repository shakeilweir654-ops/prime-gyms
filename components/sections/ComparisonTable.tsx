import { site } from "@/content/site";

export function ComparisonTable() {
  const { rows } = site.comparison;
  const planNames = site.plans.map((p) => p.name.replace("Prime ", ""));

  return (
    <div className="border border-white/10">
      {/* Desktop / tablet table */}
      <table className="hidden w-full border-collapse text-left sm:table">
        <thead>
          <tr className="border-b border-white/10">
            <th className="w-1/3 p-5 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-prime-grey">
              Feature
            </th>
            <th className="p-5 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-prime-white">
              {planNames[0]}
            </th>
            <th className="p-5 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-prime-silver">
              {planNames[1]}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.feature}
              className={i % 2 === 1 ? "bg-white/[0.02]" : undefined}
            >
              <td className="border-t border-white/10 p-5 text-sm font-medium text-prime-white">
                {row.feature}
              </td>
              <td className="border-t border-white/10 p-5 text-sm text-prime-grey">
                {row.regular}
              </td>
              <td className="border-t border-white/10 p-5 text-sm text-prime-grey">
                {row.private}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile stacked layout */}
      <div className="divide-y divide-white/10 sm:hidden">
        {rows.map((row, i) => (
          <div key={row.feature} className={i % 2 === 1 ? "bg-white/[0.02] p-5" : "p-5"}>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-prime-grey">
              {row.feature}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-prime-silver/70">
                  {planNames[0]}
                </p>
                <p className="mt-1 text-sm text-prime-white">{row.regular}</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-prime-silver/70">
                  {planNames[1]}
                </p>
                <p className="mt-1 text-sm text-prime-white">{row.private}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
