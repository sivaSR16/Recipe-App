export default function SearchBar({ setQuery }) {
  return (
    <input
      type="text"
      placeholder="Search recipes..."
      onChange={(e) => setQuery(e.target.value)}
      className="w-full p-3 border rounded-lg"
    />
  );
}
