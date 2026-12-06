import { useState } from 'react';
import Form from './Form.jsx';
import Table from './Table.jsx';
import { getAll, add, update, remove } from '../utils/db.js';
import { useAuth } from '../context/AuthContext.jsx';

// Admin ke liye reusable Create / Read / Update / Delete page
export default function CrudManager({ title, collection, fields, columns, defaults = {} }) {
  const { user } = useAuth();
  const [rows, setRows] = useState(getAll(collection));
  const [edit, setEdit] = useState(null);
  const [n, setN] = useState(0);
  const [query, setQuery] = useState('');
  const filteredRows = rows.filter((row) => Object.values(row).join(' ').toLowerCase().includes(query.toLowerCase()));

  const submit = (d) => {
    if (edit) update(collection, edit.id, d); else add(collection, { ...defaults, ownerId: user.id, ...d });
    setEdit(null); setN(n + 1); setRows(getAll(collection));
  };
  const del = (id) => { if (confirm('Delete this record?')) { remove(collection, id); setRows(getAll(collection)); } };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <div className="card">
        <h3 className="font-semibold mb-3">{edit ? 'Edit record' : 'Add record'}</h3>
        <Form key={edit ? edit.id : `new${n}`} fields={fields} initial={edit || {}} onSubmit={submit} submitText={edit ? 'Update' : 'Add'} />
      </div>
      <input className="input max-w-md" placeholder="Search records..." value={query} onChange={(e) => setQuery(e.target.value)} />
      <Table columns={columns} rows={filteredRows} actions={(r) => (
        <>
          <button className="btn-sm" onClick={() => { setEdit(r); window.scrollTo(0, 0); }}>Edit</button>
          <button className="btn-danger" onClick={() => del(r.id)}>Delete</button>
        </>
      )} />
    </div>
  );
}
