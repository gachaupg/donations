import React from 'react';
import { Link } from 'react-router-dom';
import { FiCalendar, FiHeart, FiMapPin, FiShield, FiUsers } from 'react-icons/fi';
import { getActivePrisonMinistryEvents, PRISON_OUTREACH_CAMPAIGN } from '../utils/events';

const ongoingItems = [
  {
    title: 'Prison ministry & reintegration support',
    date: 'Ongoing',
    Icon: FiShield,
    description:
      'Quarterly visits, counselling, and aftercare follow-up for returning citizens and their families.',
  },
  {
    title: 'Youth mentorship & teen mums programme',
    date: 'Ongoing',
    Icon: FiHeart,
    description:
      'Mentorship, guidance, and family follow-up that protects dignity and builds long-term stability.',
  },
  {
    title: 'Community outreach visits',
    date: 'Ongoing',
    Icon: FiUsers,
    description:
      'Family visits and support-supply deliveries across the communities we serve.',
  },
];

const statusStyles = {
  Upcoming: 'border-amber-300/50 bg-amber-300/15 text-amber-100',
  Ongoing: 'border-emerald-300/40 bg-emerald-300/10 text-emerald-100',
};

const News = () => {
  const activeEvents = getActivePrisonMinistryEvents();

  return (
    <div className="px-4 py-8 text-white sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <header className="space-y-3 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-black/10 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-amber-100">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" aria-hidden="true" />
            News &amp; events
          </span>
          <h1 className="text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold leading-[1.1]">
            Updates from the <span className="rwf-gold-text">Foundation</span>
          </h1>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-white/75 sm:text-[0.95rem]">
            Follow upcoming visits, announcements, and stories from our programmes.
          </p>
        </header>

        {activeEvents.length > 0 && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-200">
                  {PRISON_OUTREACH_CAMPAIGN.eyebrow}
                </p>
                <h2 className="mt-1 text-xl font-semibold text-white">{PRISON_OUTREACH_CAMPAIGN.title}</h2>
                <p className="mt-1 text-sm font-semibold uppercase tracking-[0.04em] text-amber-100/90">
                  Theme: {PRISON_OUTREACH_CAMPAIGN.theme}
                </p>
                <p className="mt-1 text-sm text-white/70">{PRISON_OUTREACH_CAMPAIGN.tagline}</p>
              </div>
            </div>

            <figure className="mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-amber-300/35 bg-white/[0.06] shadow-[0_18px_40px_rgba(0,0,0,0.28)]">
              <img
                src={PRISON_OUTREACH_CAMPAIGN.flyerSrc}
                alt={PRISON_OUTREACH_CAMPAIGN.flyerAlt}
                className="block h-auto w-full"
                loading="lazy"
              />
            </figure>

            <div className="grid gap-4 md:grid-cols-2">
              {activeEvents.map((event) => (
                <article
                  key={event.id}
                  className="group grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-2xl border border-amber-300/30 bg-white/[0.07] p-4 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-amber-300/50 hover:bg-white/[0.1] sm:p-5"
                >
                  <div
                    className="flex min-w-[4.25rem] flex-col items-center justify-center rounded-xl border border-amber-300/35 bg-amber-300/10 px-2.5 py-3 text-center"
                    aria-hidden="true"
                  >
                    <span className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-amber-200">
                      {event.monthLabel}
                    </span>
                    <span className="my-0.5 text-2xl font-extrabold leading-none text-white">
                      {event.dayLabel}
                    </span>
                    <span className="text-[0.65rem] font-semibold tracking-wide text-white/65">
                      {event.yearLabel}
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] ${statusStyles.Upcoming}`}
                      >
                        <FiCalendar aria-hidden="true" />
                        {event.status}
                      </span>
                      <span className="text-xs font-medium text-white/55">{event.dateLabel}</span>
                    </div>
                    <h3 className="text-base font-semibold leading-snug text-white sm:text-lg">
                      {event.shortTitle || event.title}
                    </h3>
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-amber-100">
                      {event.timeLabel && <span>{event.timeLabel}</span>}
                      {event.timeLabel && event.location && (
                        <span className="text-amber-100/50" aria-hidden="true">
                          ·
                        </span>
                      )}
                      {event.location && (
                        <span className="inline-flex items-center gap-1.5 font-medium text-white/80">
                          <FiMapPin className="flex-shrink-0 text-amber-200" aria-hidden="true" />
                          {event.location}
                        </span>
                      )}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-white/75">{event.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Ongoing programmes</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ongoingItems.map(({ title, date, Icon, description }) => (
              <article
                key={title}
                className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-amber-300/40 hover:bg-white/[0.09]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-amber-300/40 bg-amber-300/10 text-amber-200 transition group-hover:bg-amber-300/20">
                    <Icon aria-hidden="true" />
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] ${statusStyles[date] || statusStyles.Ongoing}`}
                  >
                    <FiCalendar aria-hidden="true" />
                    {date}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold leading-snug text-white sm:text-lg">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-amber-300/30 bg-gradient-to-br from-[#2d4f35] via-[#244129] to-[#1a2f1f] px-5 py-6 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-lg font-semibold text-white">Want to take part in our next visit?</h2>
            <p className="mt-1 text-sm text-white/75">Get in touch to volunteer, partner, or support an upcoming event.</p>
          </div>
          <div className="flex flex-shrink-0 flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn btn--outline">
              Contact us
            </Link>
            <Link to="/donate" className="btn btn--gold">
              Donate
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default News;
