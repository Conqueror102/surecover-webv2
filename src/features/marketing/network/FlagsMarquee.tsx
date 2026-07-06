/* eslint-disable @next/next/no-img-element */

// Flag files live in /public/flags. Add/remove freely.
const countries = [
  { code: "us", name: "United States" },
  { code: "gb", name: "United Kingdom" },
  { code: "ng", name: "Nigeria" },
  { code: "ca", name: "Canada" },
  { code: "de", name: "Germany" },
  { code: "fr", name: "France" },
  { code: "in", name: "India" },
  { code: "cn", name: "China" },
  { code: "br", name: "Brazil" },
  { code: "za", name: "South Africa" },
  { code: "jp", name: "Japan" },
  { code: "es", name: "Spain" },
  { code: "gh", name: "Ghana" },
  { code: "ae", name: "United Arab Emirates" },
  { code: "ke", name: "Kenya" },
  { code: "mx", name: "Mexico" },
  { code: "it", name: "Italy" },
  { code: "au", name: "Australia" },
  { code: "sa", name: "Saudi Arabia" },
  { code: "eg", name: "Egypt" },
  { code: "pk", name: "Pakistan" },
  { code: "id", name: "Indonesia" },
  { code: "ph", name: "Philippines" },
  { code: "tr", name: "Türkiye" },
  { code: "se", name: "Sweden" },
  { code: "nl", name: "Netherlands" },
  { code: "bd", name: "Bangladesh" },
];

/** One endless line of flag + country-name chips scrolling continuously. */
export function FlagsMarquee() {
  return (
    <div
      style={{
        maskImage:
          "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
      }}
    >
      <div className="overflow-hidden">
        <div
          className="flex w-max animate-marquee items-center gap-4"
          style={{ animationDuration: "70s" }}
        >
          {[...countries, ...countries].map((country, i) => (
            <span
              key={`${country.code}-${i}`}
              className="flex shrink-0 items-center gap-2.5 rounded-full border border-brand-100 bg-white px-4 py-2 shadow-sm"
            >
              <img
                src={`/flags/${country.code}.svg`}
                alt=""
                aria-hidden="true"
                className="h-6 w-6 shrink-0 rounded-full"
              />
              <span className="whitespace-nowrap text-sm font-medium text-brand-900">
                {country.name}
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
