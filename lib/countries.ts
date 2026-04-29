import type { CountryCode } from "@/types/arcanum";

type CountryMeta = {
  name: string;
  flag: string;
};

export const countries: Record<CountryCode, CountryMeta> = {
  KR: { name: "South Korea", flag: "🇰🇷" },
  JP: { name: "Japan", flag: "🇯🇵" },
  US: { name: "United States", flag: "🇺🇸" },
  GB: { name: "United Kingdom", flag: "🇬🇧" },
  BR: { name: "Brazil", flag: "🇧🇷" },
  UNKNOWN: { name: "Unknown", flag: "🏳️" }
};

export function countryLabel(countryCode: CountryCode) {
  const country = countries[countryCode] ?? countries.UNKNOWN;
  return `${country.flag} ${countryCode}`;
}
