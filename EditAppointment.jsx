import { useNavigate, useParams } from 'react-router-dom';
import Form from '../components/Form.jsx';
import { appointmentFields } from '../utils/fields.js';
import { getAll, getById, update } from '../utils/db.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function EditAppointment() {
  const { id } = useParams();
  const { user } = useAuth();
  const nav = useNavigate();
  const a = getById('appointments', id);
  if (!a || (user.role !== 'admin' && a.ownerId !== user.id)) return <div className="card">Appointment not found.</div>;
  const patients = getAll('patients').filter((p) => user.role === 'admin' || p.ownerId === user.id);
  return (
    <div className="card">
      <h2 className="text-2xl font-semibold mb-3">Edit Appointment</h2>
      <Form fields={appointmentFields({ patients, doctors: getAll('doctors') })} initial={a} submitText="Update"
        onSubmit={(d) => { update('appointments', id, d); nav('/my-appointments'); }} />
    </div>
  );
}
