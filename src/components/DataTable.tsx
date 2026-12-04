import {
  IconCheck,
  IconFilterOff,
  IconRefresh,
  IconStethoscope,
  IconUserCheck,
  IconUserOff,
} from '@tabler/icons-react';
import type { Appointment, AppointmentStatus, Doctor } from '../data/clinicData';

export interface DataTableProps {
  appointments: Appointment[];
  doctors: Doctor[];
  doctorFilter: string;
  statusFilter: string;
  onDoctorFilterChange: (doctorId: string) => void;
  onStatusFilterChange: (status: string) => void;
  onClearFilters: () => void;
  onUpdateStatus: (id: string, status: AppointmentStatus) => void;
  isLoading: boolean;
  onToggleLoading: () => void;
}

const STATUS_OPTIONS: AppointmentStatus[] = [
  'Scheduled',
  'Checked in',
  'With doctor',
  'Done',
  'No-show',
];

function getStatusBadgeClass(status: AppointmentStatus): string {
  switch (status) {
    case 'Done':
      return 'dk-badge dk-badge--success';
    case 'Checked in':
      return 'dk-badge dk-badge--warning';
    case 'With doctor':
      return 'dk-badge';
    case 'No-show':
      return 'dk-badge dk-badge--error';
    case 'Scheduled':
    default:
      return 'dk-badge dk-badge--neutral';
  }
}

export function DataTable({
  appointments,
  doctors,
  doctorFilter,
  statusFilter,
  onDoctorFilterChange,
  onStatusFilterChange,
  onClearFilters,
  onUpdateStatus,
  isLoading,
  onToggleLoading,
}: DataTableProps) {
  const doctorMap = new Map(doctors.map((d) => [d.id, d]));
  const hasFilters = doctorFilter !== 'all' || statusFilter !== 'all';

  return (
    <section className="dk-card dk-stack" aria-label="Today's appointment queue">
      <div className="dk-cluster dk-cluster--between">
        <div>
          <h2 className="fd-section-title">Today&apos;s appointment queue</h2>
          <p className="fd-section-subtitle">
            Showing {appointments.length}{' '}
            {appointments.length === 1 ? 'appointment' : 'appointments'}
          </p>
        </div>

        <div className="dk-cluster fd-filters">
          <label className="fd-filter-field">
            <span className="fd-sr-only">Filter by doctor</span>
            <select
              className="dk-select fd-filter-select"
              aria-label="Filter by doctor"
              value={doctorFilter}
              onChange={(e) => onDoctorFilterChange(e.target.value)}
            >
              <option value="all">All doctors</option>
              {doctors.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.name}
                </option>
              ))}
            </select>
          </label>

          <label className="fd-filter-field">
            <span className="fd-sr-only">Filter by status</span>
            <select
              className="dk-select fd-filter-select"
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => onStatusFilterChange(e.target.value)}
            >
              <option value="all">All statuses</option>
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            className="dk-btn dk-btn--secondary dk-btn--icon"
            aria-label={isLoading ? 'Stop loading simulation' : 'Refresh queue'}
            title={isLoading ? 'Stop loading simulation' : 'Refresh queue'}
            onClick={onToggleLoading}
          >
            <IconRefresh size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      {isLoading ? (
        <div
          className="fd-skeleton-list"
          role="status"
          aria-live="polite"
          aria-label="Loading appointments"
        >
          {Array.from({ length: 5 }).map((_, idx) => (
            <div key={idx} className="fd-skeleton-row" />
          ))}
        </div>
      ) : appointments.length === 0 ? (
        <div className="dk-empty">
          <IconFilterOff size={28} className="fd-muted-icon" aria-hidden="true" />
          <div className="dk-empty__title">No appointments match</div>
          <p className="dk-empty__desc">
            Try clearing the doctor or status filter, or adjusting your patient
            search.
          </p>
          {hasFilters && (
            <button
              type="button"
              className="dk-btn dk-btn--secondary"
              onClick={onClearFilters}
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <div className="dk-table-wrap">
          <table className="dk-table dk-table--stack">
            <thead>
              <tr>
                <th>Time</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Visit type</th>
                <th>Status</th>
                <th>Wait</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((apt) => {
                const doctor = doctorMap.get(apt.doctorId);
                const isLongWait =
                  apt.status === 'Checked in' && apt.waitMinutes > 20;

                return (
                  <tr key={apt.id}>
                    <td data-label="Time" className="fd-tabular">
                      {apt.time}
                    </td>
                    <td data-label="Patient">
                      <div className="fd-patient-cell">
                        <span className="fd-patient-name">
                          {apt.patientName}
                        </span>
                        <span className="fd-patient-phone fd-tabular">
                          {apt.phone}
                        </span>
                      </div>
                    </td>
                    <td data-label="Doctor">
                      {doctor ? doctor.name : 'Unassigned'}
                    </td>
                    <td data-label="Visit type">{apt.visitType}</td>
                    <td data-label="Status">
                      <span className={getStatusBadgeClass(apt.status)}>
                        {apt.status}
                      </span>
                    </td>
                    <td data-label="Wait" className="fd-tabular">
                      {apt.status === 'Scheduled' || apt.status === 'No-show' ? (
                        <span className="fd-muted-text">—</span>
                      ) : (
                        <span className={isLongWait ? 'fd-wait-alert' : ''}>
                          {apt.waitMinutes}m
                        </span>
                      )}
                    </td>
                    <td data-label="Actions">
                      <div className="fd-row-actions">
                        {apt.status === 'Scheduled' && (
                          <>
                            <button
                              type="button"
                              className="dk-btn fd-btn-compact"
                              onClick={() =>
                                onUpdateStatus(apt.id, 'Checked in')
                              }
                            >
                              <IconUserCheck size={16} aria-hidden="true" />
                              <span>Check in</span>
                            </button>
                            <button
                              type="button"
                              className="dk-btn dk-btn--ghost fd-btn-compact"
                              onClick={() => onUpdateStatus(apt.id, 'No-show')}
                            >
                              <IconUserOff size={16} aria-hidden="true" />
                              <span>No-show</span>
                            </button>
                          </>
                        )}
                        {apt.status === 'Checked in' && (
                          <>
                            <button
                              type="button"
                              className="dk-btn dk-btn--secondary fd-btn-compact"
                              onClick={() =>
                                onUpdateStatus(apt.id, 'With doctor')
                              }
                            >
                              <IconStethoscope size={16} aria-hidden="true" />
                              <span>Send in</span>
                            </button>
                            <button
                              type="button"
                              className="dk-btn dk-btn--ghost fd-btn-compact"
                              onClick={() => onUpdateStatus(apt.id, 'No-show')}
                            >
                              <IconUserOff size={16} aria-hidden="true" />
                              <span>No-show</span>
                            </button>
                          </>
                        )}
                        {apt.status === 'With doctor' && (
                          <button
                            type="button"
                            className="dk-btn dk-btn--secondary fd-btn-compact"
                            onClick={() => onUpdateStatus(apt.id, 'Done')}
                          >
                            <IconCheck size={16} aria-hidden="true" />
                            <span>Mark done</span>
                          </button>
                        )}
                        {(apt.status === 'Done' || apt.status === 'No-show') && (
                          <span className="fd-muted-text">Completed</span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
