import CrudManager from '../components/CrudManager.jsx';
import { doctorFields } from '../utils/fields.js';
import { doctorColumns } from '../components/columns.js';

export default function DoctorManagement() {
  return <CrudManager title="Doctor Management" collection="doctors" fields={doctorFields} columns={doctorColumns} />;
}
