import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { BUSINESS_INFO, TEAM_MEMBERS, TeamMember } from '../data/shopData';

const BUTTON_SCROLL_DURATION_MS = 680;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function TeamPortrait({ member }: { member: TeamMember }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded border border-gray-200 bg-[#111827] font-display text-xl font-bold tracking-wide text-white">
      {failed ? (
        <span aria-hidden="true">{member.initials}</span>
      ) : (
        <img
          src={member.photo}
          alt={member.photoAlt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full scale-[1.4] origin-[50%_15%] object-cover object-top"
        />
      )}
    </div>
  );
}

export function AboutTeamSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const animRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (animRef.current !== null) cancelAnimationFrame(animRef.current);
    };
  }, []);

  const getStepWidth = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return 0;
    const firstCard = el.querySelector<HTMLElement>('[data-testid="mobile-team-slide-0"]');
    if (!firstCard) return 0;
    return firstCard.offsetWidth + 16; // card width + gap-4 (16px)
  }, []);

  const handleScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el || rafRef.current !== null) return;

    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      const step = getStepWidth();
      if (!scrollerRef.current || step <= 0) return;
      const maxScroll = Math.max(
        0,
        scrollerRef.current.scrollWidth - scrollerRef.current.clientWidth
      );
      const current = scrollerRef.current.scrollLeft;

      let idx: number;
      if (maxScroll > 0 && current >= maxScroll - 8) {
        idx = TEAM_MEMBERS.length - 1;
      } else {
        idx = Math.round(current / step);
      }

      const clamped = Math.max(0, Math.min(TEAM_MEMBERS.length - 1, idx));
      setActiveIndex((prev) => (prev === clamped ? prev : clamped));
    });
  }, [getStepWidth]);

  const cancelAnimation = useCallback(() => {
    if (animRef.current !== null) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
      if (scrollerRef.current) {
        scrollerRef.current.style.scrollSnapType = '';
      }
    }
  }, []);

  const scrollToSlide = useCallback(
    (index: number) => {
      const el = scrollerRef.current;
      const step = getStepWidth();
      if (!el || step <= 0) return;

      cancelAnimation();

      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      const targetLeft = Math.min(maxScroll, index * step);
      const startLeft = el.scrollLeft;
      const distance = targetLeft - startLeft;
      if (Math.abs(distance) < 1) return;

      const prevSnap = el.style.scrollSnapType;
      el.style.scrollSnapType = 'none';
      const startTime = performance.now();

      const tick = (now: number) => {
        const progress = Math.min(1, (now - startTime) / BUTTON_SCROLL_DURATION_MS);
        el.scrollLeft = startLeft + distance * easeInOutCubic(progress);

        if (progress < 1) {
          animRef.current = requestAnimationFrame(tick);
        } else {
          el.style.scrollSnapType = prevSnap;
          animRef.current = null;
        }
      };

      animRef.current = requestAnimationFrame(tick);
    },
    [cancelAnimation, getStepWidth]
  );

  return (
    <section
      id="about"
      className="overflow-x-clip bg-[#F3F4F6] py-12 md:py-24"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid gap-8 md:gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-5">
            <div className="mb-6 flex items-center gap-4 rounded border border-gray-200 bg-white p-4 md:mb-7 md:gap-5">
              <div className="h-20 w-24 shrink-0 overflow-hidden bg-white md:h-24 md:w-28">
                <img
                  src={BUSINESS_INFO.logoUrl}
                  alt="Ironworks Auto Care LLC official emblem — Est. 2016 Denver, CO"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full scale-[1.32] object-contain brightness-[1.03] mix-blend-multiply"
                />
              </div>
              <div>
                <p className="font-display text-xl font-bold leading-none text-[#111827] uppercase md:text-2xl">
                  Ironworks Auto Care
                </p>
                <p className="mt-1.5 text-xs font-medium text-gray-600">
                  {BUSINESS_INFO.tagline}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#EA580C] tabular-nums">
                  {BUSINESS_INFO.street} · Est. 2016
                </p>
              </div>
            </div>

            <p className="text-xs font-semibold text-[#EA580C] md:text-sm">About Ironworks</p>
            <h2
              id="about-heading"
              className="mt-1.5 text-balance font-display text-[2rem] font-bold leading-[1.06] tracking-tight text-[#111827] md:mt-2 md:text-5xl"
            >
              Dealership-level diagnostics. Zero unnecessary upsells.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#1F2937] md:mt-5 md:text-base">
              Founded on South Broadway in 2016, {BUSINESS_INFO.name} was built around a
              simple rule: show the driver the actual problem, quote it clearly in writing,
              and fix it right the first time.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-gray-600 md:mt-4 md:text-[15px]">
              We work on SUVs, trucks, and AWD/4WD vehicles built for Front Range commuting
              and weekend mountain passes—from high-mileage daily Toyotas and Subarus to
              hard-working F-150s and Jeeps.
            </p>

            <div className="mt-6 border-t border-gray-300 pt-5 md:mt-7">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                Vehicles We Service Daily
              </h3>
              <ul className="mt-3 space-y-2 text-sm font-medium text-[#111827]">
                {BUSINESS_INFO.vehiclesList.map((vehicle) => (
                  <li key={vehicle} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 bg-[#EA580C]" aria-hidden="true" />
                    <span>{vehicle}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            {/* Mobile-only horizontal manual-scroll team carousel matching Driver Feedback */}
            <div className="md:hidden" data-testid="mobile-team-carousel">
              <div
                ref={scrollerRef}
                onScroll={handleScroll}
                onTouchStart={cancelAnimation}
                onPointerDown={cancelAnimation}
                role="region"
                aria-roledescription="carousel"
                aria-label="Ironworks Auto Care team members"
                className="no-scrollbar -mx-4 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-pl-4 pb-8 pt-2"
              >
                <div className="flex w-max items-stretch gap-4 px-4">
                  {TEAM_MEMBERS.map((member, index) => (
                    <article
                      key={member.id}
                      data-testid={`mobile-team-slide-${index}`}
                      className="flex w-[86vw] max-w-[340px] shrink-0 snap-start flex-col justify-between rounded-lg border border-gray-200 border-t-white bg-white p-5 shadow-[0_22px_40px_-14px_rgba(17,24,39,0.2),0_8px_18px_-8px_rgba(17,24,39,0.1)]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3.5">
                            <TeamPortrait member={member} />
                            <div className="min-w-0">
                              <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-[#111827]">
                                {member.name}
                              </h3>
                              <p className="mt-0.5 text-xs font-semibold text-[#EA580C]">
                                {member.role}
                              </p>
                            </div>
                          </div>
                          <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wider text-gray-400 tabular-nums">
                            0{index + 1} / 0{TEAM_MEMBERS.length}
                          </span>
                        </div>

                        <p className="mt-3 text-xs font-medium text-gray-500">
                          {member.credentials}
                        </p>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#1F2937]">
                          {member.bio}
                        </p>
                      </div>

                      <p className="mt-5 border-t border-gray-200 pt-3 text-xs text-gray-600">
                        Focus: {member.focus}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="-mt-3 flex items-center justify-between gap-4 px-0.5">
                <div
                  className="flex items-center gap-2"
                  role="group"
                  aria-label="Choose team member slide"
                >
                  {TEAM_MEMBERS.map((member, index) => {
                    const isCurrent = index === activeIndex;
                    return (
                      <button
                        key={member.id}
                        type="button"
                        onClick={() => scrollToSlide(index)}
                        aria-label={`View ${member.name}, ${member.role}`}
                        aria-current={isCurrent ? 'true' : undefined}
                        className="flex h-6 items-center px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
                      >
                        <span
                          className={`block h-1 rounded-full transition-all duration-500 ease-out ${
                            isCurrent ? 'w-7 bg-[#EA580C]' : 'w-2.5 bg-gray-300'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                  <ArrowLeftRight className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
                  <span>Swipe</span>
                </span>
              </div>
            </div>

            {/* Tablet & Desktop stacked cards — unchanged */}
            <div className="hidden gap-5 md:grid">
              {TEAM_MEMBERS.map((member) => (
                <article
                  key={member.id}
                  className="flex items-start gap-4 rounded border border-gray-200 bg-white p-5 sm:gap-5 sm:p-6"
                >
                  <TeamPortrait member={member} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[#111827]">
                        {member.name}
                      </h3>
                      <span className="text-xs font-medium text-gray-600">
                        {member.credentials}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm font-semibold text-[#EA580C]">
                      {member.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#1F2937]">
                      {member.bio}
                    </p>
                    <p className="mt-3 border-t border-gray-200 pt-2.5 text-xs text-gray-600">
                      Focus: {member.focus}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
