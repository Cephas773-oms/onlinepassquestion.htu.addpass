function SearchBar({ filters, onChange, onSearch }) {
  return (
    <div className="card flex-col" style={{ gap: 16 }}>
      <div className="flex-row" style={{ gap: 12, flexWrap: 'wrap' }}>
        <input name="search" value={filters.search} onChange={onChange} placeholder="Search by course, faculty, department, or keyword" />
        <input name="faculty" value={filters.faculty} onChange={onChange} placeholder="Faculty" />
        <input name="department" value={filters.department} onChange={onChange} placeholder="Department" />
        <input name="course" value={filters.course} onChange={onChange} placeholder="Course" />
        <input name="year" value={filters.year} onChange={onChange} placeholder="Year" />
      </div>
      <button className="primary" onClick={onSearch}>Search</button>
    </div>
  );
}

export default SearchBar;
