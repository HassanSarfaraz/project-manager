import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import Badge from '../ui/Badge';

const priorityBars = {
  low: 'border-l-slate-300',
  medium: 'border-l-blue-400',
  high: 'border-l-amber-400',
  urgent: 'border-l-rose-500',
};

export default function KanbanCard({ item, onClick }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id });
  const dragTransform = CSS.Transform.toString(transform);

  return (
    <button
      type="button"
      ref={setNodeRef}
      style={{ transform: isDragging ? `${dragTransform || ''} rotate(1deg)` : dragTransform, transition }}
      className={`w-full rounded-xl border-l-4 bg-white p-3.5 text-left shadow-sm ring-1 ring-slate-900/5 transition duration-150 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:p-4 ${priorityBars[item.priority] || priorityBars.medium} ${isDragging ? 'ring-2 ring-blue-400 shadow-lg' : ''}`}
      onClick={onClick}
      {...attributes}
      {...listeners}
    >
      <div className="flex items-start justify-between gap-2.5">
        <span className="min-w-0 flex-1 break-words text-sm font-medium leading-snug text-slate-900">{item.title}</span>
        <Badge variant={item.priority === 'urgent' ? 'rose' : item.priority === 'high' ? 'amber' : 'neutral'} className="capitalize">{item.priority}</Badge>
      </div>
      <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500 sm:mt-3">
        <span>{item.story_points ?? 1} story points</span>
        {item.due_date && <span className="whitespace-nowrap">{item.due_date}</span>}
      </div>
    </button>
  );
}
