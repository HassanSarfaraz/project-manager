import { UsersRound } from 'lucide-react';

import Card from '../ui/Card';
import EmptyState from '../ui/EmptyState';

export default function MemberList({ members = [] }) {
  return (
    <Card>
      {members.length === 0 ? (
        <EmptyState title="No project members found" description="Invite teammates to collaborate on this project." icon={UsersRound} />
      ) : (
        <div className="divide-y divide-slate-100">
          {members.map((member) => (
            <div key={member.user_id} className="flex items-center justify-between gap-3 px-3.5 py-3.5 transition-colors hover:bg-blue-50/50 sm:p-4">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">{member.user_name?.[0]?.toUpperCase()}</div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-slate-900">{member.user_name}</p>
                  <p className="text-xs capitalize text-slate-500">{member.role}</p>
                </div>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-blue-100 px-2.5 py-1 text-xs font-medium capitalize text-blue-800">{member.role}</span>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
