export default function SearchInput({ value, onChange }) {
  return (
    <input
      aria-label="Search projects"
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search..."
      style={{ padding: "8px", width: "100%", marginBottom: "12px" }}
    />
  );
}
