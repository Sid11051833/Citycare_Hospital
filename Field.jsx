export default function Field({ f, value, error, onChange }) {
  return (
    <label className="flex flex-col text-sm text-slate-600 gap-1 dark:text-slate-300">
      {f.label}
      {f.type === 'select' ? (
        <select name={f.name} value={value} onChange={onChange} className="input">
          <option value="">Select...</option>
          {f.options.map((o) => {
            const { value: v, label } = typeof o === 'string' ? { value: o, label: o } : o;
            return <option key={v} value={v}>{label}</option>;
          })}
        </select>
      ) : (
        <input name={f.name} type={f.type} value={value} onChange={onChange} className="input" />
      )}
      {error && <span className="text-red-600 text-xs">{error}</span>}
    </label>
  );
}
