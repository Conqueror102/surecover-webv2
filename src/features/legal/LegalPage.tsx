import Link from "next/link";
import { Container } from "@/components/ui/Container";
import type { LegalPolicy } from "./policies";

type LegalPageProps = {
  policy: LegalPolicy;
};

export function LegalPage({ policy }: LegalPageProps) {
  return (
    <main className="bg-white">
      <section className="relative overflow-hidden bg-brand-950 px-4 pb-16 pt-28 text-white sm:pb-20 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage: "radial-gradient(85% 75% at 20% 0%, #000, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(85% 75% at 20% 0%, #000, transparent 70%)",
          }}
        />

        <Container className="relative">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-brand-400" />
              <span className="text-[13px] font-semibold uppercase tracking-[0.18em] text-brand-300">
                {policy.eyebrow}
              </span>
            </div>
            <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
              {policy.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-100/75">
              {policy.description}
            </p>
            <p className="mt-6 text-sm font-medium text-brand-300">
              {policy.effectiveDate}
            </p>
          </div>
        </Container>
      </section>

      <section className="px-4 py-14 sm:py-18">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
            <aside className="hidden lg:block">
              <div className="sticky top-28 border-l border-brand-100 pl-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-500">
                  On this page
                </p>
                <nav className="mt-4 space-y-2">
                  {policy.sections.map((section) => (
                    <a
                      key={section.title}
                      href={`#${slugify(section.title)}`}
                      className="block text-sm leading-snug text-brand-950/55 transition-colors hover:text-brand-700"
                    >
                      {section.title}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            <div className="mx-auto w-full max-w-3xl">
              {policy.emergencyNotice ? (
                <div className="mb-8 border-l-4 border-red-500 bg-red-50 px-5 py-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-red-700">
                    Emergency notice
                  </p>
                  <p className="mt-2 text-[15px] leading-relaxed text-red-950/80">
                    {policy.emergencyNotice}
                  </p>
                </div>
              ) : null}

              <article className="space-y-10">
                {policy.sections.map((section) => (
                  <section
                    key={section.title}
                    id={slugify(section.title)}
                    className="scroll-mt-28 border-b border-brand-100 pb-10 last:border-b-0"
                  >
                    <h2 className="text-xl font-bold tracking-tight text-brand-950 sm:text-2xl">
                      {section.title}
                    </h2>

                    {section.body?.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="mt-4 text-[15px] leading-7 text-brand-950/70"
                      >
                        {paragraph}
                      </p>
                    ))}

                    {section.bullets ? (
                      <ul className="mt-5 space-y-3">
                        {section.bullets.map((item) => (
                          <li key={item} className="flex gap-3 text-[15px] leading-7 text-brand-950/70">
                            <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {section.table ? (
                      <div className="mt-5 overflow-hidden border border-brand-100">
                        <table className="w-full border-collapse text-left text-sm">
                          <thead className="bg-brand-50 text-brand-950">
                            <tr>
                              {section.table.headers.map((header) => (
                                <th key={header} className="px-4 py-3 font-semibold">
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-brand-100">
                            {section.table.rows.map(([purpose, basis]) => (
                              <tr key={purpose}>
                                <td className="px-4 py-3 leading-6 text-brand-950/70">
                                  {purpose}
                                </td>
                                <td className="px-4 py-3 leading-6 text-brand-950/70">
                                  {basis}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : null}
                  </section>
                ))}
              </article>

              <div className="mt-12 flex flex-wrap gap-3 border-t border-brand-100 pt-8">
                <Link
                  href="/terms"
                  className="inline-flex rounded-full border border-brand-100 px-5 py-2.5 text-sm font-semibold text-brand-950 transition-colors hover:border-brand-300 hover:bg-brand-50"
                >
                  Terms
                </Link>
                <Link
                  href="/privacy"
                  className="inline-flex rounded-full border border-brand-100 px-5 py-2.5 text-sm font-semibold text-brand-950 transition-colors hover:border-brand-300 hover:bg-brand-50"
                >
                  Privacy
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
