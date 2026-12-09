const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'Ogos',
  'September',
  'October',
  'November',
  'December',
];
// //--------------------display opton from startyear till now.getFullYear();--------------------
const now = new Date();
const startYear = 2024;
const endYear = now.getFullYear();
const YEARS = Array.from(
  { length: endYear - startYear + 1 },
  (_, index) => startYear + index,
);

function AdminSelectFilter({ onFilterChange, month, year }) {
  return (
    <>
      <select
        value={month}
        onChange={(e) => onFilterChange('month', e.target.value)}
      >
        {MONTHS.map((name, index) => (
          <option key={name} value={index}>
            {name}
          </option>
        ))}
      </select>
      <select
        value={year}
        onChange={(e) => onFilterChange('year', e.target.value)}
      >
        {YEARS.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
    </>
  );
}

export default AdminSelectFilter;
