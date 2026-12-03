import { profile } from "app/lib/profile";
import { GlyphPlate } from "./Glyph";

// The two companies, in the same ruled-table grammar as the status table.
export function Ventures() {
  return (
    <div className="overflow-x-auto">
      <table className="!table w-full !max-w-none !whitespace-normal border-collapse font-mono text-xs sm:text-sm">
        <thead>
          <tr className="text-left text-[var(--dim)]">
            <th scope="col" className="py-2 pr-4 font-normal">NAME</th>
            <th scope="col" className="py-2 pr-4 font-normal">ROLE</th>
            <th scope="col" className="hidden py-2 font-normal sm:table-cell">KIND</th>
          </tr>
        </thead>
        <tbody>
          {profile.ventures.map((v) => (
            <tr key={v.org} className="border-t border-[var(--line)] align-baseline">
              <td className="py-3 pr-4">
                <a href={v.url} target="_blank" rel="noopener noreferrer" className="font-sans text-sm font-semibold text-[var(--text)] decoration-[var(--lit)] decoration-1 underline-offset-4 hover:underline sm:text-base">
                  {v.org}
                </a>
                <span className="mt-1 block text-[var(--dim)] sm:hidden">{v.what}</span>
              </td>
              <td className="whitespace-nowrap py-3 pr-4 text-[var(--text)]">{v.role}</td>
              <td className="hidden py-3 text-[var(--dim)] sm:table-cell">{v.what}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Profile page: each company with its own instrument. Tesar gets the twin, Daedalus the proof search.
export function VentureScenes({ marks }: { marks: number }) {
  return (
    <div className="grid gap-x-12 gap-y-14 md:grid-cols-2">
      {profile.ventures.map((v) => (
        <div key={v.org}>
          <GlyphPlate scene={v.scene} marks={marks} control={false} className="mx-auto md:mx-0" />
          <h3 className="mt-6 text-2xl font-semibold tracking-[-0.02em]">
            <a href={v.url} target="_blank" rel="noopener noreferrer" className="text-[var(--text)] decoration-[var(--lit)] decoration-1 underline-offset-4 hover:underline">
              {v.org}
            </a>
          </h3>
          <p className="mt-2 font-mono text-sm text-[var(--text)]">{v.role}</p>
          <p className="mt-1 text-[var(--dim)]">{v.what}</p>
        </div>
      ))}
    </div>
  );
}
