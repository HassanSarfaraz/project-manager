export default function FilterBar({
  filters,
  onChange,
  onClear,
  hasActiveFilters,
  members = [],
  labels = [],
  totalCount = 0,
  filteredCount = 0,
}) {
  return (
    <div className="mb-5 grid grid-cols-2 items-center gap-2.5 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-900/5 sm:flex sm:flex-wrap sm:p-4">
      <input
        type="search"
        aria-label="Search work items"
        placeholder="Search title, description, labels..."
        className="col-span-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 sm:min-w-[200px] sm:flex-1"
        value={filters.query}
        onChange={(event) => onChange('query', event.target.value)}
      />

      <select
        aria-label="Filter by assignee"
        className="w-full max-w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 sm:w-auto"
        value={filters.assigneeId}
        onChange={(event) => onChange('assigneeId', event.target.value)}
      >
        <option value="">All assignees</option>
        <option value="unassigned">Unassigned</option>
        {members.map((member) => (
          <option key={member.user_id} value={member.user_id}>
            {member.user_name}
          </option>
        ))}
      </select>

      <select
        aria-label="Filter by priority"
        className="w-full max-w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 sm:w-auto"
        value={filters.priority}
        onChange={(event) => onChange('priority', event.target.value)}
      >
        <option value="">All priorities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
        <option value="urgent">Urgent</option>
      </select>

      <select
        aria-label="Filter by type"
        className="w-full max-w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 sm:w-auto"
        value={filters.type}
        onChange={(event) => onChange('type', event.target.value)}
      >
        <option value="">All types</option>
        <option value="epic">Epic</option>
        <option value="story">Story</option>
        <option value="task">Task</option>
        <option value="bug">Bug</option>
      </select>

      <select
        aria-label="Filter by label"
        className="w-full max-w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 sm:w-auto"
        value={filters.label}
        onChange={(event) => onChange('label', event.target.value)}
      >
        <option value="">All labels</option>
        {labels.map((label) => (
          <option key={label} value={label}>
            {label}
          </option>
        ))}
      </select>

      <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-600">
        <input
          type="checkbox"
          className="h-4 w-4 shrink-0 rounded border-slate-300 text-blue-600 focus:ring-4 focus:ring-blue-100"
          checked={filters.overdueOnly}
          onChange={(event) => onChange('overdueOnly', event.target.checked)}
        />
        <span className="truncate">Overdue only</span>
      </label>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={onClear}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Clear
        </button>
      )}

      <span className="col-span-2 text-right text-xs font-medium text-slate-500 sm:ml-auto">
        {filteredCount} of {totalCount} items
      </span>
    </div>
  );
}
