import {
  IconCalendarEvent,
  IconClockHour4,
  IconHourglassHigh,
  IconUserCheck,
  IconUserOff,
} from '@tabler/icons-react';

export interface MetricsProps {
  appointmentsToday: number;
  checkedIn: number;
  currentlyWaiting: number;
  avgWaitMinutes: number;
  noShows: number;
  longWaitCount: number;
}

export function Metrics({
  appointmentsToday,
  checkedIn,
  currentlyWaiting,
  avgWaitMinutes,
  noShows,
  longWaitCount,
}: MetricsProps) {
  const checkedInPct =
    appointmentsToday > 0 ? Math.round((checkedIn / appointmentsToday) * 100) : 0;

  return (
    <section aria-label="Today's clinic metrics">
      <div className="dk-grid dk-grid--dense fd-metrics-grid">
        <article className="dk-stat">
          <span className="dk-stat__label fd-stat-label">
            <IconCalendarEvent size={14} aria-hidden="true" />
            <span>Appointments today</span>
          </span>
          <span className="dk-stat__value">{appointmentsToday}</span>
          <span className="dk-stat__delta">Total scheduled</span>
        </article>

        <article className="dk-stat">
          <span className="dk-stat__label fd-stat-label">
            <IconUserCheck size={14} aria-hidden="true" />
            <span>Checked in</span>
          </span>
          <span className="dk-stat__value">{checkedIn}</span>
          <span className="dk-stat__delta dk-stat__delta--positive">
            {checkedInPct}% arrived
          </span>
        </article>

        <article className="dk-stat">
          <span className="dk-stat__label fd-stat-label">
            <IconHourglassHigh size={14} aria-hidden="true" />
            <span>Currently waiting</span>
          </span>
          <span className="dk-stat__value">{currentlyWaiting}</span>
          <span
            className={`dk-stat__delta ${
              longWaitCount > 0 ? 'dk-stat__delta--negative' : ''
            }`}
          >
            {longWaitCount > 0
              ? `${longWaitCount} waiting > 20m`
              : 'All under 20m'}
          </span>
        </article>

        <article className="dk-stat">
          <span className="dk-stat__label fd-stat-label">
            <IconClockHour4 size={14} aria-hidden="true" />
            <span>Avg wait time</span>
          </span>
          <span className="dk-stat__value">{avgWaitMinutes}m</span>
          <span className="dk-stat__delta">Across active queue</span>
        </article>

        <article className="dk-stat">
          <span className="dk-stat__label fd-stat-label">
            <IconUserOff size={14} aria-hidden="true" />
            <span>No-shows</span>
          </span>
          <span className="dk-stat__value">{noShows}</span>
          <span
            className={`dk-stat__delta ${
              noShows > 0 ? 'dk-stat__delta--negative' : ''
            }`}
          >
            {noShows === 0 ? 'None today' : 'Marked absent'}
          </span>
        </article>
      </div>
    </section>
  );
}
