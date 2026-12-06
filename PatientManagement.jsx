import CrudManager from '../components/CrudManager.jsx';
import { patientFields } from '../utils/fields.js';
import { patientColumns } from '../components/columns.js';

export default function PatientManagement() {
  return <CrudManager title="Patient Management" collection="patients" fields={patientFields} columns={patientColumns} />;
}
