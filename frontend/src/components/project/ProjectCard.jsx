import { ArrowUpRight, Users } from 'lucide-react';

import Badge from '../ui/Badge';

export default function ProjectCard({ project, isActive = false, onClick }) {
  return (
    <button
      type="button"
      className={`group w-full rounded-2xl border-l-2 bg-white p-4 text-left shadow-sm transition duration-150 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:p-5 ${
        isActive ? 'border-blue-600 ring-2 ring-blue-500/30' : 'border-blue-500 ring-1 ring-slate-900/5'
      }`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-2.5">
        <h3 className="min-w-0 flex-1 truncate text-sm font-semibold tracking-tight text-slate-900 sm:text-base">{project.name}</h3>
        <Badge variant={isActive ? 'green' : 'blue'}>{isActive ? 'Active' : (project.role || 'Project')}</Badge>
      </div>
      <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-slate-500 sm:text-sm">{project.description || 'No description provided.'}</p>
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 sm:mt-5 sm:pt-4">
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
          <Users size={15} strokeWidth={1.75} aria-hidden="true" />
          {project.member_count ?? '—'} members
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 sm:text-sm">
          Open <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </span>
      </div>
    </button>
  );
}
