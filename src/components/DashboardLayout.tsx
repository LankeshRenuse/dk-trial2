import type { ReactNode } from 'react';
import { IconCalendarPlus, IconSearch, IconStethoscope } from '@tabler/icons-react';

interface DashboardLayoutProps {
  clinicName: string;
  todayLabel: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onNewAppointment: () => void;
  sidebar: ReactNode;
  children: ReactNode;
}

export function DashboardLayout({
  clinicName,
  todayLabel,
  searchQuery,
  onSearchChange,
  onNewAppointment,
  sidebar,
  children,
}: DashboardLayoutProps) {
  return (
    <div className="fd-page">
      <header className="dk-topbar fd-topbar">
        <div className="fd-topbar__left">
          <div className="dk-topbar__brand">
            <IconStethoscope size={22} aria-hidden="true" />
            <span>{clinicName}</span>
          </div>
          <span className="fd-topbar__date">{todayLabel}</span>
        </div>

        <div className="fd-topbar__actions">
          <div className="fd-search-wrap">
            <IconSearch size={18} className="fd-search-icon" aria-hidden="true" />
            <input
              type="search"
              className="dk-input fd-search-input"
              placeholder="Search patient or phone..."
              aria-label="Search patient name or phone number"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
          <button
            type="button"
            className="dk-btn fd-new-btn"
            onClick={onNewAppointment}
          >
            <IconCalendarPlus size={18} aria-hidden="true" />
            <span>New appointment</span>
          </button>
        </div>
      </header>

      <div className="dk-container dk-container--wide fd-main-wrap">
        <div className="dk-sidebar fd-sidebar">
          <aside className="dk-stack" aria-label="Doctors on duty">
            {sidebar}
          </aside>
          <main className="dk-stack">{children}</main>
        </div>
      </div>
    </div>
  );
}
