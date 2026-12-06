import { getById } from '../utils/db.js';
const nm = (c, id) => getById(c, id)?.name ?? '(removed)';
export const doctorColumns = [
  { label: 'Name', render: (r) => r.name }, { label: 'Specialization', render: (r) => r.spec },
  { label: 'Experience', render: (r) => `${r.exp} yrs` }, { label: 'Availability', render: (r) => r.avail },
];
export const patientColumns = [
  { label: 'Name', render: (r) => r.name }, { label: 'Age', render: (r) => r.age }, { label: 'Gender', render: (r) => r.gender },
  { label: 'Phone', render: (r) => r.phone }, { label: 'Email', render: (r) => r.email },
];
export const appointmentColumns = [
  { label: 'Patient', render: (r) => nm('patients', r.patientId) }, { label: 'Doctor', render: (r) => nm('doctors', r.doctorId) },
  { label: 'Date', render: (r) => r.date }, { label: 'Time', render: (r) => r.time },
  { label: 'Reason', render: (r) => r.reason }, { label: 'Status', render: (r) => r.status },
];
