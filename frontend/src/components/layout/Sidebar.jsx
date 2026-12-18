import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Bell,
  CalendarDays,
  ChevronDown,
  ClipboardList,
  LayoutDashboard,
  ListTodo,
  LogOut,
  Settings,
  Sparkles,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';

import { useAuthStore } from '../../store/authStore';
import { useProjectStore } from '../../store/projectStore';

const linkClass = ({ isActive }) => (
  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition duration-150 ${
    isActive
      ? 'bg-blue-600 text-white shadow-sm'
      : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700'
  }`
);

function NavigationLink({ to, label, icon: Icon, disabled = false, end = false, onNavigate }) {
  return (
    <NavLink
      className={({ isActive }) => disabled
        ? 'flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300'
        : linkClass({ isActive })}
      to={to}
      end={end}
      aria-disabled={disabled}
      onClick={(event) => {
        if (disabled) {
          event.preventDefault();
          return;
        }
        onNavigate?.();
      }}
    >
      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
      <span>{label}</span>
    </NavLink>
  );
}

function NavSection({ title, children }) {
  return (
    <div className="space-y-1">
      <p className="px-3 pb-1 pt-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">{title}</p>
      {children}
    </div>
  );
}

export function SidebarContent({ onNavigate }) {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);
  const activeProject = useProjectStore((state) => state.activeProject);
  const projects = useProjectStore((state) => state.projects);
  const setActiveProject = useProjectStore((state) => state.setActiveProject);
  const clearActiveProject = useProjectStore((state) => state.clearActiveProject);

  const handleLogout = () => {
    onNavigate?.();
    logout();
    clearActiveProject();
    navigate('/login');
  };

  return (
    <div className="flex min-h-full flex-col px-3 py-4">
      <div className="mb-5 flex items-center gap-3 px-2 pr-10 lg:pr-2">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-600 text-sm font-bold text-white shadow-sm">PM</div>
        <div className="min-w-0">
          <h1 className="truncate text-sm font-semibold tracking-tight text-slate-900">Project Manager</h1>
          <p className="text-xs text-slate-500">Workspace</p>
        </div>
      </div>

      {activeProject && (
        <div className="mb-4 rounded-xl border border-blue-100 bg-blue-50 p-2.5">
          <p className="px-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-blue-700">Current project</p>
          {projects.length > 1 ? (
            <div className="relative mt-1">
              <select
                aria-label="Switch current project"
                value={activeProject.id}
                onChange={(event) => {
                  const next = projects.find((project) => String(project.id) === String(event.target.value));
                  if (next) setActiveProject(next);
                }}
                className="w-full appearance-none rounded-lg bg-white/80 py-1.5 pl-2.5 pr-7 text-xs font-semibold text-slate-900 ring-1 ring-blue-200/80 outline-none focus:ring-2 focus:ring-blue-500"
              >
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>{project.name}</option>
                ))}
              </select>
              <ChevronDown size={14} className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-blue-600" aria-hidden="true" />
            </div>
          ) : (
            <p className="mt-1 truncate px-1 text-sm font-semibold text-slate-900">{activeProject.name}</p>
          )}
        </div>
      )}

      <nav className="space-y-1">
        <NavSection title="Workspace">
          <NavigationLink to="/" end label="Dashboard" icon={LayoutDashboard} onNavigate={onNavigate} />
          <NavigationLink to="/my-tasks" label="My Tasks" icon={ListTodo} onNavigate={onNavigate} />
          <NavigationLink to="/notifications" label="Notifications" icon={Bell} onNavigate={onNavigate} />
        </NavSection>
        <NavSection title="Planning">
          <NavigationLink to="/backlog" end label="Backlog" icon={ClipboardList} disabled={!activeProject} onNavigate={onNavigate} />
          <NavigationLink to="/board" label="Board" icon={Workflow} disabled={!activeProject} onNavigate={onNavigate} />
          <NavigationLink to="/sprint" label="Sprints & Analytics" icon={Zap} disabled={!activeProject} onNavigate={onNavigate} />
          <NavigationLink to="/calendar" label="Calendar" icon={CalendarDays} disabled={!activeProject} onNavigate={onNavigate} />
        </NavSection>
        <NavSection title="Insights">
          <NavigationLink to="/reports" label="Reports" icon={BarChart3} disabled={!activeProject} onNavigate={onNavigate} />
          <NavigationLink to="/retro" label="Retro" icon={ClipboardList} disabled={!activeProject} onNavigate={onNavigate} />
          <NavigationLink to="/ai" end label="AI Assistant" icon={Sparkles} disabled={!activeProject} onNavigate={onNavigate} />
          <NavigationLink to="/ai/history" label="AI History" icon={BarChart3} disabled={!activeProject} onNavigate={onNavigate} />
        </NavSection>
        <NavSection title="Project">
          <NavigationLink to="/members" label="Team Members" icon={Users} disabled={!activeProject} onNavigate={onNavigate} />
          <NavigationLink to="/settings" label="Settings" icon={Settings} disabled={!activeProject} onNavigate={onNavigate} />
        </NavSection>
      </nav>

      <div className="mt-auto border-t border-slate-200 pt-3">
        <Link
          to="/profile"
          onClick={() => onNavigate?.()}
          className="flex min-w-0 items-center gap-3 rounded-xl px-2 py-2 transition hover:bg-slate-100"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-slate-800">{user?.name || 'User'}</p>
            <p className="truncate text-xs text-slate-500">{user?.email || ''}</p>
          </div>
        </Link>
        <button
          type="button"
          className="mt-1 inline-flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          onClick={handleLogout}
        >
          <LogOut size={18} strokeWidth={1.75} aria-hidden="true" />
          Logout
        </button>
      </div>
    </div>
  );
}

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 overflow-y-auto border-r border-slate-200 bg-white shadow-sm lg:block">
      <SidebarContent />
    </aside>
  );
}
