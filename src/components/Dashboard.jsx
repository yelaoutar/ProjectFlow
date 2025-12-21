import { useState } from 'react';
import ViewToggle from './ViewToggle';
import ProjectCard from './ProjectCard';
import ProjectListItem from './ProjectListItem';
import Spinner from './Spinner';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import InteractiveHoverButton from './interactiveButton';

const Dashboard = () => {
  const profile = useSelector((state) => state.profile.profile);
  const navigate = useNavigate();
  const projects = useSelector((state) => state.projects.projects);
  const isLoading = useSelector((state) => state.projects.isLoading);
  const [viewMode, setViewMode] = useState('card');

  if (isLoading) {
    return (
      <main className="flex-1 p-4 md:p-6 lg:p-8 w-full lg:w-auto">
        <div className="flex items-center justify-center h-[60vh]">
          <Spinner size="lg" text="Loading projects..." />
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 p-4 md:p-6 lg:p-8 w-full lg:w-auto">
      <div className="layout-content-container flex flex-col w-full mx-auto">

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-4 md:mb-6">
          <div className="flex flex-col gap-1">
            <p className="text-slate-900 dark:text-white text-2xl md:text-3xl font-bold leading-tight">Welcome back, {profile.full_name}!</p>
            <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base font-normal leading-normal">Here's a look at your current projects.</p>
          </div>
          {/* <button

            onClick={() => navigate('/create-project')}
            className="flex items-center justify-center gap-2 overflow-hidden rounded-lg h-10 px-3 md:px-4 bg-primary text-white text-xs md:text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors"
          >
            <span className="material-symbols-outlined text-base">add_circle</span>
            <span className="truncate hidden sm:inline" >Create New Project</span>
            <span className="truncate sm:hidden">New</span>
          </button> */}
          <div className="relative justify-center">
            <InteractiveHoverButton text="Create New Project" onClick={() => navigate('/create-project')} />
          </div>
        </div>



        {projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-4">
            <div className="flex items-center justify-center w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-800 mb-6">
              <span className="material-symbols-outlined text-4xl text-slate-400 dark:text-slate-500">folder_open</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">No projects yet</h3>
            <p className="text-slate-500 dark:text-slate-400 text-center mb-6 max-w-md">
              Get started by creating your first project. Collaborate with your team and track your progress!
            </p>
            <button
              onClick={() => navigate('/create-project')}
              className="flex items-center justify-center gap-2 rounded-lg h-12 px-6 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors"
            >
              <span className="material-symbols-outlined text-lg">add_circle</span>
              Create Your First Project
            </button>
          </div>
        ) : viewMode === 'card' ? (
          <>
            <ViewToggle activeView={viewMode} onViewChange={setViewMode} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-4 md:gap-6">
              {projects.map(project => (
                <ProjectCard
                  key={project.id}
                  id={project.id}
                  title={project.name}
                  course={project.tag}
                  dueDate={new Date(project.due_date).toLocaleDateString()}
                  imageUrl={project.image_url}
                  leaderName={project.users.full_name}
                  leaderImage={project.users.profile_img}
                  leaderId={project.users.id}
                  project={project}
                />

              ))}
            </div>
          </>
        ) : (
          <>
            <ViewToggle activeView={viewMode} onViewChange={setViewMode} />
            <div className="flex flex-col gap-3">
              {projects.map(project => (
                <ProjectListItem
                  key={project.id}
                  id={project.id}
                  title={project.name}
                  course={project.tag}
                  dueDate={new Date(project.due_date).toLocaleDateString()}
                  imageUrl={project.image_url}
                  leaderName={project.users.full_name}
                  leaderImage={project.users.profile_img}
                  leaderId={project.users.id}
                  project={project}
                />
              ))}
            </div>
          </>
        )}
      </div>




    </main>
  );
};

export default Dashboard;
