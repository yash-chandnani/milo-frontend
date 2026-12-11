import Icon from "@/components/ui/Icon";

export default function AdminToolbar({ statuses, status, onStatus, search, onSearch, help }) {
  return (
    <div className="flex flex-col gap-2 mb-2">
      <div className="flex flex-wrap gap-3">
        {statuses ? (
          <select value={status} onChange={(e) => onStatus(e.target.value)} aria-label="Status" className="input w-auto py-2">
            <option value="">All statuses</option>
            {statuses.map((s) => <option key={s}>{s}</option>)}
          </select>
        ) : null}
        {onSearch ? (
          <label className="relative flex-1 max-w-sm">
            <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-[20px] text-text-muted" />
            <input type="search" value={search} onChange={(e) => onSearch(e.target.value)} placeholder="Search name, title or area" className="input py-2 pl-10" />
          </label>
        ) : null}
      </div>
      {help ? <p className="text-body-sm text-text-muted">{help}</p> : null}
    </div>
  );
}
