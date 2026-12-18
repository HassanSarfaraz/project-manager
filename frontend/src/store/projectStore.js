import { create } from 'zustand';

function readStoredProject() {
  try {
    const raw = localStorage.getItem('activeProject') || sessionStorage.getItem('activeProject');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export const useProjectStore = create((set) => ({
  projects: [],
  projectsLoaded: false,
  activeProject: readStoredProject(),
  setProjects: (projects) =>
    set((state) => {
      let nextActive = state.activeProject;
      if (projects.length === 0) {
        nextActive = null;
      } else if (!nextActive || !projects.some((project) => String(project.id) === String(nextActive.id))) {
        nextActive = projects[0];
      } else {
        const refreshed = projects.find((project) => String(project.id) === String(nextActive.id));
        if (refreshed) nextActive = refreshed;
      }
      try {
        if (nextActive) {
          localStorage.setItem('activeProject', JSON.stringify(nextActive));
          sessionStorage.setItem('activeProject', JSON.stringify(nextActive));
        } else {
          localStorage.removeItem('activeProject');
          sessionStorage.removeItem('activeProject');
        }
      } catch {
        // Ignore storage quota errors
      }
      return { projects, projectsLoaded: true, activeProject: nextActive };
    }),
  setActiveProject: (activeProject) => {
    try {
      if (activeProject) {
        localStorage.setItem('activeProject', JSON.stringify(activeProject));
        sessionStorage.setItem('activeProject', JSON.stringify(activeProject));
      } else {
        localStorage.removeItem('activeProject');
        sessionStorage.removeItem('activeProject');
      }
    } catch {
      // Ignore storage quota errors
    }
    set({ activeProject });
  },
  clearActiveProject: () => {
    try {
      localStorage.removeItem('activeProject');
      sessionStorage.removeItem('activeProject');
    } catch {
      // Ignore storage quota errors
    }
    set({ activeProject: null, projects: [], projectsLoaded: false });
  },
}));
