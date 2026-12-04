import { useState, type FormEvent } from 'react';
import { IconX } from '@tabler/icons-react';
import type { Appointment, Doctor } from '../data/clinicData';

export interface NewAppointmentModalProps {
  doctors: Doctor[];
  onClose: () => void;
  onCreate: (appointment: Omit<Appointment, 'id' | 'status' | 'waitMinutes'>) => void;
}

export function NewAppointmentModal({
  doctors,
  onClose,
  onCreate,
}: NewAppointmentModalProps) {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('+91 ');
  const [doctorId, setDoctorId] = useState(doctors[0]?.id ?? '');
  const [time, setTime] = useState('03:15 PM');
  const [visitType, setVisitType] = useState('Consultation');
  const [error, setError] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedName = patientName.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setError('Please enter the patient name.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    onCreate({
      patientName: trimmedName,
      phone: trimmedPhone,
      doctorId,
      time: time.trim() || '03:15 PM',
      visitType: visitType.trim() || 'Consultation',
    });
  }

  return (
    <div
      className="fd-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-apt-title"
    >
      <div className="dk-card fd-modal">
        <div className="dk-cluster dk-cluster--between">
          <h2 id="new-apt-title" className="fd-section-title">
            New appointment
          </h2>
          <button
            type="button"
            className="dk-btn dk-btn--ghost dk-btn--icon"
            aria-label="Close new appointment dialog"
            onClick={onClose}
          >
            <IconX size={18} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="dk-stack" noValidate>
          <div className="dk-field" data-invalid={Boolean(error && !patientName.trim())}>
            <label htmlFor="apt-patient" className="dk-field__label">
              Patient name
            </label>
            <input
              id="apt-patient"
              type="text"
              className="dk-input"
              placeholder="e.g. Rohan Deshmukh"
              value={patientName}
              onChange={(e) => {
                setPatientName(e.target.value);
                setError('');
              }}
              required
            />
          </div>

          <div className="dk-field">
            <label htmlFor="apt-phone" className="dk-field__label">
              Phone number
            </label>
            <input
              id="apt-phone"
              type="tel"
              className="dk-input"
              placeholder="+91 98201 00000"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setError('');
              }}
              required
            />
          </div>

          <div className="dk-grid dk-grid--dense">
            <div className="dk-field">
              <label htmlFor="apt-doctor" className="dk-field__label">
                Doctor
              </label>
              <select
                id="apt-doctor"
                className="dk-select"
                value={doctorId}
                onChange={(e) => setDoctorId(e.target.value)}
              >
                {doctors.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="dk-field">
              <label htmlFor="apt-time" className="dk-field__label">
                Time slot
              </label>
              <input
                id="apt-time"
                type="text"
                className="dk-input"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
          </div>

          <div className="dk-field">
            <label htmlFor="apt-type" className="dk-field__label">
              Visit type
            </label>
            <select
              id="apt-type"
              className="dk-select"
              value={visitType}
              onChange={(e) => setVisitType(e.target.value)}
            >
              <option value="Consultation">Consultation</option>
              <option value="Follow-up">Follow-up</option>
              <option value="Lab review">Lab review</option>
              <option value="Vaccination">Vaccination</option>
              <option value="Walk-in">Walk-in</option>
            </select>
          </div>

          {error && (
            <p className="fd-form-error" role="alert">
              {error}
            </p>
          )}

          <div className="dk-cluster dk-cluster--end">
            <button
              type="button"
              className="dk-btn dk-btn--secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="dk-btn">
              Add appointment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
