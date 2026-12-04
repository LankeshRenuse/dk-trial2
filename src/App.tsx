import { useMemo, useState } from 'react';
import {
  CLINIC_NAME,
  DOCTORS,
  INITIAL_APPOINTMENTS,
  type Appointment,
  type AppointmentStatus,
} from './data/clinicData';
import { DashboardLayout } from './components/DashboardLayout';
import { AlertsStrip } from './components/AlertsStrip';
import { Metrics } from './components/Metrics';
import { DataTable } from './components/DataTable';
import { DoctorsPanel } from './components/DoctorsPanel';
import { NewAppointmentModal } from './components/NewAppointmentModal';

export function App() {
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [doctorFilter, setDoctorFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const todayLabel = useMemo(() => {
    return new Intl.DateTimeFormat('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date());
  }, []);

  const filteredAppointments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return appointments.filter((apt) => {
      if (doctorFilter !== 'all' && apt.doctorId !== doctorFilter) {
        return false;
      }
      if (statusFilter !== 'all' && apt.status !== statusFilter) {
        return false;
      }
      if (q) {
        const matchesName = apt.patientName.toLowerCase().includes(q);
        const matchesPhone = apt.phone.replace(/\s+/g, '').includes(q.replace(/\s+/g, ''));
        return matchesName || matchesPhone;
      }
      return true;
    });
  }, [appointments, doctorFilter, statusFilter, searchQuery]);

  const metrics = useMemo(() => {
    const appointmentsToday = appointments.length;
    const checkedIn = appointments.filter(
      (a) =>
        a.status === 'Checked in' ||
        a.status === 'With doctor' ||
        a.status === 'Done',
    ).length;
    const waitingList = appointments.filter((a) => a.status === 'Checked in');
    const currentlyWaiting = waitingList.length;
    const avgWaitMinutes =
      currentlyWaiting > 0
        ? Math.round(
            waitingList.reduce((sum, a) => sum + a.waitMinutes, 0) /
              currentlyWaiting,
          )
        : 0;
    const noShows = appointments.filter((a) => a.status === 'No-show').length;
    const longWaitPatients = waitingList.filter((a) => a.waitMinutes > 20);

    return {
      appointmentsToday,
      checkedIn,
      currentlyWaiting,
      avgWaitMinutes,
      noShows,
      longWaitPatients,
    };
  }, [appointments]);

  const lateDoctors = useMemo(
    () => DOCTORS.filter((d) => d.delayMinutes > 0),
    [],
  );

  function handleUpdateStatus(id: string, nextStatus: AppointmentStatus) {
    setAppointments((prev) =>
      prev.map((apt) => {
        if (apt.id !== id) return apt;
        return {
          ...apt,
          status: nextStatus,
          waitMinutes:
            nextStatus === 'Checked in' && apt.waitMinutes === 0
              ? 1
              : nextStatus === 'No-show'
                ? 0
                : apt.waitMinutes,
        };
      }),
    );
  }

  function handleClearFilters() {
    setDoctorFilter('all');
    setStatusFilter('all');
    setSearchQuery('');
  }

  function handleToggleLoading() {
    if (isLoading) {
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    window.setTimeout(() => {
      setIsLoading(false);
    }, 800);
  }

  function handleCreateAppointment(
    newApt: Omit<Appointment, 'id' | 'status' | 'waitMinutes'>,
  ) {
    const created: Appointment = {
      ...newApt,
      id: `apt-${Date.now()}`,
      status: 'Scheduled',
      waitMinutes: 0,
    };
    setAppointments((prev) => [...prev, created]);
    setIsModalOpen(false);
  }

  return (
    <>
      <DashboardLayout
        clinicName={CLINIC_NAME}
        todayLabel={todayLabel}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNewAppointment={() => setIsModalOpen(true)}
        sidebar={
          <DoctorsPanel
            doctors={DOCTORS}
            appointments={appointments}
            selectedDoctorId={doctorFilter}
            onSelectDoctor={setDoctorFilter}
          />
        }
      >
        <AlertsStrip
          longWaitPatients={metrics.longWaitPatients}
          lateDoctors={lateDoctors}
          onFilterDoctor={setDoctorFilter}
        />

        <Metrics
          appointmentsToday={metrics.appointmentsToday}
          checkedIn={metrics.checkedIn}
          currentlyWaiting={metrics.currentlyWaiting}
          avgWaitMinutes={metrics.avgWaitMinutes}
          noShows={metrics.noShows}
          longWaitCount={metrics.longWaitPatients.length}
        />

        <DataTable
          appointments={filteredAppointments}
          doctors={DOCTORS}
          doctorFilter={doctorFilter}
          statusFilter={statusFilter}
          onDoctorFilterChange={setDoctorFilter}
          onStatusFilterChange={setStatusFilter}
          onClearFilters={handleClearFilters}
          onUpdateStatus={handleUpdateStatus}
          isLoading={isLoading}
          onToggleLoading={handleToggleLoading}
        />
      </DashboardLayout>

      {isModalOpen && (
        <NewAppointmentModal
          doctors={DOCTORS}
          onClose={() => setIsModalOpen(false)}
          onCreate={handleCreateAppointment}
        />
      )}
    </>
  );
}

export default App;
