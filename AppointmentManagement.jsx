import CrudManager from '../components/CrudManager.jsx';
import { appointmentFields } from '../utils/fields.js';
import { appointmentColumns } from '../components/columns.js';
import { getAll } from '../utils/db.js';

export default function AppointmentManagement() {
  const fields = appointmentFields({ patients: getAll('patients'), doctors: getAll('doctors'), status: true });
  return <CrudManager title="Appointment Management" collection="appointments" fields={fields} columns={appointmentColumns} defaults={{ status: 'Pending' }} />;
}
