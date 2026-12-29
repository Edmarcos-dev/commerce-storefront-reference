import { Camera, FileText, KeyRound, MessageSquareText } from 'lucide-react';
import { CONVENIENCE_ITEMS } from '../data/shopData';

const ICONS = {
  dvi: Camera,
  estimates: FileText,
  updates: MessageSquareText,
  dropoff: KeyRound,
} as const;

export function ConvenienceBar() {
  return (
    <section
      id="why-us"
      className="border-b border-gray-200 bg-[#F3F4F6] py-14 sm:py-16"
      aria-labelledby="why-us-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-gray-300 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-[#EA580C]">Why Choose Ironworks</p>
            <h2
              id="why-us-heading"
              className="mt-1 font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl"
            >
              Clear proof before every approval
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-gray-600">
            No mystery line items, no waiting on hold, and no work performed without your
            written sign-off.
          </p>
        </div>

        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-gray-300">
          {CONVENIENCE_ITEMS.map((item, idx) => {
            const Icon = ICONS[item.id as keyof typeof ICONS];
            return (
              <div
                key={item.id}
                className={`flex flex-col ${
                  idx === 0
                    ? 'lg:pr-7'
                    : idx === CONVENIENCE_ITEMS.length - 1
                    ? 'lg:pl-7'
                    : 'lg:px-7'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-[#EA580C]" aria-hidden="true" />
                  <span className="text-xs font-semibold text-gray-500 tabular-nums">
                    {item.index}
                  </span>
                </div>
                <h3 className="mt-3.5 font-display text-2xl font-bold tracking-tight text-[#111827]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1F2937]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
