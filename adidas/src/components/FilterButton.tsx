export type TypeFilter = "all" | "active" | "complited";

interface IFilterButton {
    currentFilter: TypeFilter,
    onFilterChange:  (filter:TypeFilter) => void
}

export function FilterButtons({ currentFilter, onFilterChange}: IFilterButton) {

  const filters = [
    { value: 'all', label: 'Все' },
    { value: 'active', label: 'Активные' },
    { value: 'completed', label: 'Завершённые' }
  ];

  return (
    <div className="filter-buttons">
      {filters.map(filter => (
        <button
          key={filter.value}
          className={`btn btn-filter ${currentFilter === filter.value ? 'active' : ''}`}
          onClick={() => onFilterChange(filter.value as TypeFilter)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
