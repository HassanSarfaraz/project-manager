import { BookOpen, Bug, Check, Layers3 } from 'lucide-react';
import { useDraggable } from '@dnd-kit/core';

import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';

const typeIcons = { epic: Layers3, story: BookOpen, task: Check, bug: Bug };
const priorityVariants = { low: 'neutral', medium: 'blue', high: 'amber', urgent: 'rose' };
const statusVariants = { todo: 'neutral', in_progress: 'blue', review: 'amber', done: 'green' };

function getLocalDateString() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${today.getFullYear()}-${month}-${day}`;
}

function formatDueDate(value) {
  const [year, month, day] = value.split('-').map(Number);
  const monthName = new Intl.DateTimeFormat('en-GB', { month: 'short' }).format(new Date(year, month - 1, day));
  return `${day} ${monthName}`;
}

export default function WorkItemRow({ item, items = [], draggable = false, onClick }) {
  const draggableState = useDraggable({ id: item.id, disabled: !draggable });
  const children = item.type === 'epic' ? items.filter((workItem) => workItem.parent_id === item.id) : [];
  const parentEpic = item.parent_id
    ? items.find((workItem) => workItem.id === item.parent_id && workItem.type === 'epic')
    : null;
  const overdue = Boolean(item.due_date && item.status !== 'done' && item.due_date < getLocalDateString());
  const totalPoints = children.reduce((total, child) => total + (child.story_points || 0), 0);
  const completedPoints = children.reduce(
    (total, child) => total + (child.status === 'done' ? child.story_points || 0 : 0),
    0,
  );
  const progress = totalPoints ? Math.min(100, Math.round((completedPoints / totalPoints) * 100)) : 0;
  const dragProps = draggable ? {
    ref: draggableState.setNodeRef,
    ...draggableState.listeners,
    ...draggableState.attributes,
  } : {};
  const TypeIcon = typeIcons[item.type] || Check;

  return (
    <div
      className={`group flex flex-col gap-2 px-3.5 py-3.5 transition duration-150 hover:bg-blue-50/50 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:px-4 ${onClick ? 'cursor-pointer' : ''} ${draggableState.isDragging ? 'opacity-50' : ''}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onClick();
        }
      } : undefined}
      {...dragProps}
    >
      <div className="flex min-w-0 items-start gap-2.5 sm:flex-1 sm:items-center sm:gap-3">
        <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700 sm:mt-0 sm:h-9 sm:w-9">
          <TypeIcon size={16} strokeWidth={1.75} aria-hidden="true" />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
          <span className="line-clamp-2 break-words text-sm font-medium leading-snug text-slate-900 sm:line-clamp-none sm:max-w-md sm:truncate">
            {item.title}
          </span>
          {parentEpic && (
            <div className="hidden sm:inline-flex">
              <Badge variant="blue" className="max-w-44">{parentEpic.title}</Badge>
            </div>
          )}
          {item.due_date && (
            <div className="hidden sm:inline-flex">
              <Badge variant={overdue ? 'rose' : 'neutral'}>
                Due {formatDueDate(item.due_date)}
              </Badge>
            </div>
          )}
        </div>
        {item.assignee_id && (
          <div className="sm:hidden">
            <Avatar name={item.assignee_name || 'Member'} />
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-1.5 pl-10 sm:justify-end sm:gap-2 sm:pl-0">
        {parentEpic && (
          <Badge variant="blue" className="max-w-[9.5rem] sm:hidden">{parentEpic.title}</Badge>
        )}
        <Badge variant={priorityVariants[item.priority] || 'neutral'} className="capitalize">{item.priority}</Badge>
        <Badge variant={statusVariants[item.status] || 'neutral'} className="capitalize">{item.status.replace('_', ' ')}</Badge>
        <Badge variant="neutral">{item.story_points ?? 1} pts</Badge>
        {item.due_date && (
          <Badge variant={overdue ? 'rose' : 'neutral'} className="sm:hidden">
            Due {formatDueDate(item.due_date)}
          </Badge>
        )}
        {item.assignee_id && (
          <div className="hidden sm:inline-flex">
            <Avatar name={item.assignee_name || 'Member'} />
          </div>
        )}
      </div>

      {item.type === 'epic' && (
        <div className="w-full pl-10 sm:pl-12">
          {children.length === 0 ? (
            <p className="text-xs text-slate-500">No child items</p>
          ) : (
            <>
              <div
                role="progressbar"
                aria-label={`${item.title} progress`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                className="mb-1.5 h-1.5 overflow-hidden rounded-full bg-blue-100"
              >
                <div className="h-full rounded-full bg-blue-600" style={{ width: `${progress}%` }} />
              </div>
              <p className="text-xs text-slate-500">
                {completedPoints} of {totalPoints} points done ({children.length} items)
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
