// Form fields + validation rules
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export const patientFields = [
  { name: 'name', label: 'Full Name', type: 'text', required: true },
  { name: 'age', label: 'Age', type: 'number', required: true, min: 1, max: 120 },
  { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female', 'Other'], required: true },
  { name: 'phone', label: 'Phone (10 digits)', type: 'tel', required: true, pattern: /^\d{10}$/, msg: 'Phone must be exactly 10 digits' },
  { name: 'email', label: 'Email', type: 'email', required: true, pattern: EMAIL, msg: 'Enter a valid email' },
  { name: 'address', label: 'Address', type: 'text', required: true },
  { name: 'bloodGroup', label: 'Blood group', type: 'select', options: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] },
  { name: 'allergies', label: 'Known allergies (optional)', type: 'text' },
  { name: 'medicalHistory', label: 'Medical history / notes (optional)', type: 'text' },
];

export const doctorFields = [
  { name: 'name', label: 'Doctor Name', type: 'text', required: true },
  { name: 'spec', label: 'Specialization', type: 'text', required: true },
  { name: 'exp', label: 'Experience (years)', type: 'number', required: true, min: 0, max: 60 },
  { name: 'avail', label: 'Availability', type: 'text', required: true },
];

export const registerFields = [
  { name: 'name', label: 'Full Name', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true, pattern: EMAIL, msg: 'Enter a valid email' },
  { name: 'password', label: 'Password (min 6 chars)', type: 'password', required: true, minLen: 6 },
];

export const loginFields = registerFields.slice(1);

export const appointmentFields = ({ patients, doctors, status = false, futureOnly = false }) => [
  { name: 'patientId', label: 'Patient', type: 'select', required: true, options: patients.map((p) => ({ value: p.id, label: p.name })) },
  { name: 'doctorId', label: 'Doctor', type: 'select', required: true, options: doctors.map((d) => ({ value: d.id, label: `${d.name} - ${d.spec}` })) },
  { name: 'date', label: 'Date', type: 'date', required: true, futureOnly },
  { name: 'time', label: 'Time', type: 'time', required: true },
  { name: 'reason', label: 'Reason', type: 'text', required: true },
  ...(status ? [{ name: 'status', label: 'Status', type: 'select', required: true, options: ['Pending', 'Confirmed', 'Completed', 'Cancelled'] }] : []),
];

export function validate(fields, data) {
  const errors = {};
  const today = new Date().toISOString().slice(0, 10);
  fields.forEach((f) => {
    const v = String(data[f.name] ?? '').trim();
    if (f.required && !v) return (errors[f.name] = `${f.label.replace(/ \(.*\)/, '')} is required`);
    if (f.pattern && !f.pattern.test(v)) errors[f.name] = f.msg;
    else if (f.minLen && v.length < f.minLen) errors[f.name] = `Minimum ${f.minLen} characters`;
    else if (f.type === 'number' && (Number(v) < f.min || Number(v) > f.max)) errors[f.name] = `Must be between ${f.min} and ${f.max}`;
    else if (f.futureOnly && v < today) errors[f.name] = 'Date cannot be in the past';
  });
  return errors;
}
