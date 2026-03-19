const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      className="border p-2 rounded w-2/3"
      placeholder="🔍 Search..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
};

export default SearchBar;