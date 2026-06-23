const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="mb-8">
      <input
        type="text"
        placeholder="Search jobs, companies, locations..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none focus:border-cyan-500"
      />
    </div>
  );
};

export default SearchBar;