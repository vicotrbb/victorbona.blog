import { profile } from "app/lib/profile";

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
