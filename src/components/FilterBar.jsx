const FilterBar = ({ filter, setFilter }) => {
  return (
    <div className="flex flex-wrap gap-3 mb-8">

      <button
        onClick={() => setFilter("All")}
        className={`px-4 py-2 rounded-lg ${
          filter === "All"
            ? "bg-cyan-600"
            : "bg-slate-800"
        }`}
      >
        All
      </button>

      <button
        onClick={() => setFilter("Full Time")}
        className={`px-4 py-2 rounded-lg ${
          filter === "Full Time"
            ? "bg-cyan-600"
            : "bg-slate-800"
        }`}
      >
        Full Time
      </button>

      <button
        onClick={() => setFilter("Remote")}
        className={`px-4 py-2 rounded-lg ${
          filter === "Remote"
            ? "bg-cyan-600"
            : "bg-slate-800"
        }`}
      >
        Remote
      </button>

    </div>
  );
};

export default FilterBar;