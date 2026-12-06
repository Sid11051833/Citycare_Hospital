import { useState } from 'react';
import Field from './Field.jsx';
import { validate } from '../utils/fields.js';

export default function Form({ fields, initial = {}, onSubmit, submitText = 'Save' }) {
  const [data, setData] = useState(initial);
  const [errors, setErrors] = useState({});
  const change = (e) => setData({ ...data, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const er = validate(fields, data);
    setErrors(er);
    if (Object.keys(er).length) return;
    onSubmit(Object.fromEntries(fields.map((f) => [f.name, String(data[f.name]).trim()])));
  };
  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) => <Field key={f.name} f={f} value={data[f.name] ?? ''} error={errors[f.name]} onChange={change} />)}
      <div className="sm:col-span-2"><button className="btn">{submitText}</button></div>
    </form>
  );
}
