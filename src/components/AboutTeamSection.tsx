import { useState } from 'react';
import { BUSINESS_INFO, TEAM_MEMBERS, TeamMember } from '../data/shopData';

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
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full scale-[1.4] origin-[50%_15%] object-cover object-top"
        />
      )}
    </div>
  );
}

export function AboutTeamSection() {
  return (
    <section
      id="about"
      className="bg-[#F3F4F6] py-20 sm:py-24"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="mb-7 flex items-center gap-5 rounded border border-gray-200 bg-white p-4">
              <div className="h-24 w-28 shrink-0 overflow-hidden bg-white">
                <img
                  src={BUSINESS_INFO.logoUrl}
                  alt="Ironworks Auto Care LLC official emblem — Est. 2016 Denver, CO"
                  className="h-full w-full scale-[1.32] object-contain brightness-[1.03] mix-blend-multiply"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-bold leading-none text-[#111827] uppercase">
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

            <p className="text-sm font-semibold text-[#EA580C]">About Ironworks</p>
            <h2
              id="about-heading"
              className="mt-2 text-balance font-display text-4xl font-bold tracking-tight text-[#111827] sm:text-5xl"
            >
              Dealership-level diagnostics. Zero unnecessary upsells.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#1F2937]">
              Founded on South Broadway in 2016, {BUSINESS_INFO.name} was built around a
              simple rule: show the driver the actual problem, quote it clearly in writing,
              and fix it right the first time.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-[15px]">
              We work on SUVs, trucks, and AWD/4WD vehicles built for Front Range commuting
              and weekend mountain passes—from high-mileage daily Toyotas and Subarus to
              hard-working F-150s and Jeeps.
            </p>

            <div className="mt-7 border-t border-gray-300 pt-5">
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

          <div className="lg:col-span-7">
            <div className="grid gap-5">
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
