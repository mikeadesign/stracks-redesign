'use client';

import { useClientValue } from '../../useClientValue';
import styles from './Hours.module.scss';

// Temporary. The notice stops showing after the last holiday date (Chicago
// time), so it can't linger into the new year. Delete this component and its
// use in Hours.tsx once it's no longer wanted.
const LAST_DAY = '2027-01-01';

const holidays = [
  { date: 'Thursday, Dec 24', label: 'Christmas Eve', hours: '9am to 3pm' },
  { date: 'Friday, Dec 25', label: 'Christmas', hours: 'Closed' },
  { date: 'Saturday, Dec 26', label: '', hours: 'Closed' },
  { date: 'Thursday, Dec 31', label: 'New Year\u2019s Eve', hours: '9am to 4pm' },
  { date: 'Friday, Jan 1', label: 'New Year\u2019s Day', hours: 'Closed' },
];

export default function HolidayNotice() {
  // en-CA formats as YYYY-MM-DD, which compares correctly as a string. Null
  // until hydration, so the static HTML includes the notice and an expired
  // one disappears on load.
  const today = useClientValue(
    () =>
      new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Chicago',
      }).format(new Date()),
    null as string | null
  );

  if (today !== null && today > LAST_DAY) return null;

  return (
    <aside className={styles.holiday} aria-labelledby="holiday-hours-title">
      <h3 id="holiday-hours-title">Holiday Hours</h3>
      <ul>
        {holidays.map(({ date, label, hours }) => (
          <li key={date}>
            <span>
              {date}
              {label ? ` (${label})` : ''}
            </span>
            <strong>{hours}</strong>
          </li>
        ))}
      </ul>
    </aside>
  );
}
