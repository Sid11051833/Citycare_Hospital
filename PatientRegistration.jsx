import { useNavigate } from 'react-router-dom';
import Form from '../components/Form.jsx';
import { patientFields } from '../utils/fields.js';
import { add } from '../utils/db.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function PatientRegistration() {
  const { user } = useAuth();
  const nav = useNavigate();
  return (
    <div className="card">
      <h2 className="text-2xl font-semibold mb-3">Patient Registration</h2>
      <Form fields={patientFields} submitText="Register patient" onSubmit={(d) => { add('patients', { ...d, ownerId: user.id }); nav('/patients'); }} />
    </div>
  );
}
