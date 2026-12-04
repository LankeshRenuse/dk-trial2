import { IconAlertTriangle, IconClockExclamation } from '@tabler/icons-react';
import type { Appointment, Doctor } from '../data/clinicData';

export interface AlertsStripProps {
  longWaitPatients: Appointment[];
  lateDoctors: Doctor[];
  onFilterDoctor: (doctorId: string) => void;
}

export function AlertsStrip({
  longWaitPatients,
  lateDoctors,
  onFilterDoctor,
}: AlertsStripProps) {
  if (longWaitPatients.length === 0 && lateDoctors.length === 0) {
    return null;
  }

  return (
    <section className="fd-alerts" aria-label="Active clinic alerts">
      {longWaitPatients.length > 0 && (
        <div className="fd-alert fd-alert--danger" role="status">
          <IconAlertTriangle size={18} className="fd-alert__icon" aria-hidden="true" />
          <div className="fd-alert__body">
            <strong>
              {longWaitPatients.length}{' '}
              {longWaitPatients.length === 1 ? 'patient' : 'patients'} waiting
              over 20 min:
            </strong>{' '}
            <span>
              {longWaitPatients
                .map((p) => `${p.patientName} (${p.waitMinutes}m)`)
                .join(', ')}
            </span>
          </div>
        </div>
      )}

      {lateDoctors.length > 0 && (
        <div className="fd-alert fd-alert--warning" role="status">
          <IconClockExclamation size={18} className="fd-alert__icon" aria-hidden="true" />
          <div className="fd-alert__body">
            <strong>Doctors running late:</strong>{' '}
            <span className="fd-alert__links">
              {lateDoctors.map((doc, idx) => (
                <span key={doc.id}>
                  <button
                    type="button"
                    className="fd-inline-link"
                    onClick={() => onFilterDoctor(doc.id)}
                  >
                    {doc.name} (+{doc.delayMinutes}m)
                  </button>
                  {idx < lateDoctors.length - 1 ? ', ' : ''}
                </span>
              ))}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
