import { IconDoor } from '@tabler/icons-react';
import type { Appointment, Doctor, DoctorStatus } from '../data/clinicData';

export interface DoctorsPanelProps {
  doctors: Doctor[];
  appointments: Appointment[];
  selectedDoctorId: string;
  onSelectDoctor: (doctorId: string) => void;
}

function getDoctorBadgeClass(status: DoctorStatus): string {
  switch (status) {
    case 'available':
      return 'dk-badge dk-badge--success';
    case 'with patient':
      return 'dk-badge';
    case 'on break':
    default:
      return 'dk-badge dk-badge--warning';
  }
}

export function DoctorsPanel({
  doctors,
  appointments,
  selectedDoctorId,
  onSelectDoctor,
}: DoctorsPanelProps) {
  return (
    <section className="dk-card dk-stack" aria-label="Doctors on duty today">
      <div className="dk-cluster dk-cluster--between">
        <h2 className="fd-section-title">Doctors on duty</h2>
        <span className="fd-section-subtitle">{doctors.length} active</span>
      </div>

      <ul className="fd-doctor-list">
        {doctors.map((doc) => {
          const remaining = appointments.filter(
            (a) =>
              a.doctorId === doc.id &&
              (a.status === 'Scheduled' || a.status === 'Checked in'),
          ).length;
          const isSelected = selectedDoctorId === doc.id;

          return (
            <li key={doc.id} className="fd-doctor-item">
              <button
                type="button"
                className={`fd-doctor-btn ${
                  isSelected ? 'fd-doctor-btn--active' : ''
                }`}
                onClick={() =>
                  onSelectDoctor(isSelected ? 'all' : doc.id)
                }
                aria-pressed={isSelected}
              >
                <div className="fd-doctor-top">
                  <div>
                    <div className="fd-doctor-name">{doc.name}</div>
                    <div className="fd-doctor-spec">{doc.specialty}</div>
                  </div>
                  <span className={getDoctorBadgeClass(doc.status)}>
                    {doc.status}
                  </span>
                </div>

                <div className="fd-doctor-meta">
                  <span className="fd-doctor-room">
                    <IconDoor size={14} aria-hidden="true" />
                    <span>{doc.room}</span>
                  </span>
                  <span className="fd-tabular">
                    {remaining} {remaining === 1 ? 'patient' : 'patients'} left
                  </span>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
