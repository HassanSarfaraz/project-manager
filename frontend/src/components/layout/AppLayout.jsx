import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';

import client from '../../api/client';
import { useProjectStore } from '../../store/projectStore';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function AppLayout() {
  const setProjects = useProjectStore((state) => state.setProjects);

  useEffect(() => {
    let cancelled = false;
    client.get('/api/projects')
      .then(({ data }) => {
        if (!cancelled && Array.isArray(data)) {
          setProjects(data);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [setProjects]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/60">
      <Sidebar />
      <Topbar />
      <main className="min-h-[calc(100vh-4rem)] lg:ml-64">
        <div className="mx-auto max-w-7xl px-3.5 py-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
