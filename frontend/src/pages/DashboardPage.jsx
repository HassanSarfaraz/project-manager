import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, ArrowRight, CheckCircle2, CircleDashed, ClipboardList, Gauge, Layers3, Plus, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

import client from '../api/client';
import CreateProjectModal from '../components/project/CreateProjectModal';
import ProjectCard from '../components/project/ProjectCard';
import Button from '../components/ui/Button';
import Card, { CardHeader } from '../components/ui/Card';
import EmptyState from '../components/ui/EmptyState';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import { useProjectStore } from '../store/projectStore';

const DEMO_PREFIX = '[Demo] ';

export default function DashboardPage() {
  const navigate = useNavigate();
  const projects = useProjectStore((state) => state.projects);
  const setProjects = useProjectStore((state) => state.setProjects);
  const activeProject = useProjectStore((state) => state.activeProject);
  const setActiveProject = useProjectStore((state) => state.setActiveProject);
  const clearActiveProject = useProjectStore((state) => state.clearActiveProject);
  const [showModal, setShowModal] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [projectItems, setProjectItems] = useState([]);
  const [projectSprints, setProjectSprints] = useState([]);

  const fetchProjects = useCallback(async () => {
    try {
      const { data } = await client.get('/api/projects');
      setProjects(data);
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Unable to load projects');
    }
  }, [setProjects]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  useEffect(() => {
    if (!activeProject?.id) {
      setProjectItems([]);
      setProjectSprints([]);
      return undefined;
    }
    let cancelled = false;
    Promise.all([
      client.get(`/api/projects/${activeProject.id}/items`),
      client.get(`/api/projects/${activeProject.id}/sprints`),
    ])
      .then(([itemsRes, sprintsRes]) => {
        if (cancelled) return;
        setProjectItems(itemsRes.data || []);
        setProjectSprints(sprintsRes.data || []);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [activeProject?.id]);

  const metrics = useMemo(() => {
    if (!activeProject) {
      return { total: '—', inProgress: '—', done: '—', sprintProgress: '—' };
    }
    const total = projectItems.length;
    const inProgress = projectItems.filter((item) => item.status === 'in_progress').length;
    const done = projectItems.filter((item) => item.status === 'done').length;
    const activeSprint = projectSprints.find((sprint) => sprint.status === 'active') || projectSprints[0];
    const sprintProgress = activeSprint && activeSprint.committed_points > 0
      ? `${Math.min(100, Math.round((activeSprint.completed_points / activeSprint.committed_points) * 100))}%`
      : activeSprint
        ? '0%'
        : '—';
    return { total, inProgress, done, sprintProgress };
  }, [activeProject, projectItems, projectSprints]);

  const handleProjectCreated = (project) => {
    const next = [project, ...projects];
    setProjects(next);
    setActiveProject(project);
  };

  const handleLoadDemo = async () => {
    setSeeding(true);
    try {
      const { data } = await client.post('/api/demo/seed');
      const count = data.created?.length || 0;
      toast.success(
        count > 0
          ? `Loaded ${count} demo project${count === 1 ? '' : 's'}`
          : 'Demo projects are already loaded',
      );
      await fetchProjects();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Unable to load demo data');
    } finally {
      setSeeding(false);
    }
  };

  const handleRemoveDemo = async () => {
    if (!window.confirm('Remove all demo projects and their sample data?')) return;
    setRemoving(true);
    try {
      const { data } = await client.delete('/api/demo');
      if (activeProject?.name?.startsWith(DEMO_PREFIX) || data.removed_projects?.includes(activeProject?.name)) {
        clearActiveProject();
      }
      toast.success(
        data.removed_count > 0
          ? `Removed ${data.removed_count} demo project${data.removed_count === 1 ? '' : 's'}`
          : 'No demo projects to remove',
      );
      await fetchProjects();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Unable to remove demo data');
    } finally {
      setRemoving(false);
    }
  };

  const handleQuickAction = (targetPath) => {
    const targetProject = activeProject || projects[0];
    if (!targetProject) {
      toast('Create a project or load demo data first', { icon: 'ℹ️' });
      return;
    }
    if (!activeProject) {
      setActiveProject(targetProject);
    }
    navigate(targetPath);
  };

  const hasDemoProjects = projects.some((project) => project.name?.startsWith(DEMO_PREFIX));
  const headerActions = (
    <>
      <Button size="sm" className="sm:px-4 sm:py-2.5 sm:text-sm" variant="secondary" disabled={seeding || removing} onClick={handleLoadDemo}>
        {seeding ? 'Loading demo…' : 'Load demo data'}
      </Button>
      {hasDemoProjects && (
        <Button size="sm" className="sm:px-4 sm:py-2.5 sm:text-sm" variant="danger" disabled={seeding || removing} onClick={handleRemoveDemo}>
          {removing ? 'Removing…' : 'Remove demo data'}
        </Button>
      )}
      <Button size="sm" className="sm:px-4 sm:py-2.5 sm:text-sm" onClick={() => setShowModal(true)}>
        <Plus size={16} /> New project
      </Button>
    </>
  );

  return (
    <section className="space-y-5 sm:space-y-6">
      <PageHeader
        eyebrow="Overview"
        title="Your projects"
        subtitle="Plan work, track delivery, and use AI to unblock teams."
        actions={headerActions}
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label="Total items" value={metrics.total} trend={activeProject?.name || 'Workspace metrics'} icon={Layers3} />
        <StatCard label="In progress" value={metrics.inProgress} trend={activeProject?.name || 'Workspace metrics'} icon={Activity} />
        <StatCard label="Done" value={metrics.done} trend={activeProject?.name || 'Workspace metrics'} icon={CheckCircle2} />
        <StatCard label="Sprint progress" value={metrics.sprintProgress} trend={activeProject?.name || 'Workspace metrics'} icon={Gauge} />
      </div>
      <div className="grid gap-5 sm:gap-6 xl:grid-cols-[minmax(0,1.8fr)_minmax(18rem,0.8fr)]">
        <Card className="p-4 sm:p-5">
          <CardHeader title="Projects" description={`${projects.length} projects in your workspace`} className="mb-4 sm:mb-5" />
          {projects.length === 0 ? (
            <EmptyState
              icon={CircleDashed}
              title="No projects yet."
              description="Create a project or load demo data to explore sample sprints, backlogs, and AI risk analysis."
              action={<Button onClick={() => setShowModal(true)}><Plus size={16} /> Create project</Button>}
            />
          ) : (
            <div className="grid gap-3.5 sm:gap-4 md:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  isActive={String(activeProject?.id) === String(project.id)}
                  onClick={() => {
                    setActiveProject(project);
                    navigate('/backlog');
                  }}
                />
              ))}
            </div>
          )}
        </Card>
        <Card className="p-4 sm:p-5">
          <CardHeader
            title="Quick actions"
            description={activeProject ? `Active: ${activeProject.name}` : 'Jump into the work that matters.'}
            className="mb-3 sm:mb-4"
          />
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => handleQuickAction('/backlog')}
              className="flex w-full items-center justify-between rounded-xl p-3 text-left text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
            >
              <span className="flex items-center gap-3"><ClipboardList size={18} strokeWidth={1.75} /> Open backlog</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
            <button
              type="button"
              onClick={() => handleQuickAction('/sprint')}
              className="flex w-full items-center justify-between rounded-xl p-3 text-left text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
            >
              <span className="flex items-center gap-3"><Gauge size={18} strokeWidth={1.75} /> View sprint analytics</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
            <button
              type="button"
              onClick={() => handleQuickAction('/ai')}
              className="flex w-full items-center justify-between rounded-xl p-3 text-left text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
            >
              <span className="flex items-center gap-3"><Sparkles size={18} strokeWidth={1.75} /> Open AI assistant</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>
        </Card>
      </div>
      {showModal && <CreateProjectModal onClose={() => setShowModal(false)} onCreated={handleProjectCreated} />}
    </section>
  );
}
