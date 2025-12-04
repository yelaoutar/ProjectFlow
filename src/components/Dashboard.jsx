import React from 'react';
import ViewToggle from './ViewToggle';
import ProjectCard from './ProjectCard';
import CreateProjectModal from './CreateProjectModal';

const Dashboard = ({ 
  showCreateModal,
  onCloseModal,
  onCreateProject
}) => {
  const projects = [
    {
      id: 1,
      title: 'Biology Lab Report',
      course: 'BIO-101',
      dueDate: 'Oct 26, 2023',
      progress: 75,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVkE1Y_0D2iTbtxWNQZQRn9lANKc5Cevj8ixea3Nu4nWPXcNHPnwqAV-4moBikuq3HUMNEw1VDRUaiCeapE5tq_ANxR_zQGIlUEvP10OFW6b2QGWBwYTrGm_OIZvKvvZbt_9k0_AzXqkgtHDxqBHSt0BSH1usOvXVj6Y7M7VD-gHYPHQyld8GNbvSSIzqOZSfb9pO6hkRxmbyIw9H8PaJJ7ZSnWaAe4Fd4e_MHrlG7TxL1JQ1IBaqejHPPMF91CXnc2XwE4-XjYGI'
    },
    {
      id: 2,
      title: 'History Thesis Paper',
      course: 'HIS-305',
      dueDate: 'Nov 15, 2023',
      progress: 40,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJSKAE4a3nPikY6DWuY36JDD5AOv_BvL49z67EZ2JVLbxFiyJy7K8jS5xhC25HX04QHe-XOZqRV6FiMqE2qqxJZp5K3wUE_R2yotZOrMHHC-LspXFL-IbO3MQYLCfgPvG4P_vkBTwB1WBzvUKqD6r3V9TATvteJRrth5AiwPT2Qllh-cglpcOZQiONeDuRX6zPOZdgnd9T_kaxKuQ9xGFCuRDwbVvi3e2HjnczQ-kwGuKI7YIjsMi2yr8UhBwExI9EJ5X6joQ7FLo'
    },
    {
      id: 3,
      title: 'Marketing Group Presentation',
      course: 'MKT-210',
      dueDate: 'Dec 01, 2023',
      progress: 90,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGRaonhperCYms_XoGftksrNrAzHsKLWJf95U9V2Vr8WtyfefQS2xabrgP47_YLO_uIXSaCAFnh3D0n-r1t0i706D1JiVuA2L2v_3LM2Qgy-xOlsNHlzpTvWnMbhnuC3GJBrS912eJvT0S4zk4LzUXNAHjXBspI1L8ps4LYGwxfFOVHFkvsatdGjJIxGisScRWSIcfyuUxNoYMOIxT4DfpTzQap-Y8gduCXVhW05w0TUl8dlMy_rp4l-nqYpEPnbZj3ayl2h3RNTc'
    }
  ];

  return (
    <main className="flex-1 p-4 md:p-6 lg:p-8 w-full lg:w-auto">
      <div className="layout-content-container flex flex-col w-full mx-auto">
        {/* Welcome section with Create button */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-4 md:mb-6">
          <div className="flex flex-col gap-1">
            <p className="text-slate-900 dark:text-white text-2xl md:text-3xl font-bold leading-tight">Welcome back, Jessica!</p>
            <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base font-normal leading-normal">Here's a look at your current projects.</p>
          </div>
          <button 
            onClick={onCreateProject}
            className="flex items-center justify-center gap-2 overflow-hidden rounded-lg h-10 px-3 md:px-4 bg-primary text-white text-xs md:text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors"
          >
            <span className="material-symbols-outlined text-base">add_circle</span>
            <span className="truncate hidden sm:inline">Create New Project</span>
            <span className="truncate sm:hidden">New</span>
          </button>
        </div>

        <ViewToggle />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-4 md:gap-6">
          {projects.map(project => (
            <ProjectCard 
              key={project.id}
              title={project.title}
              course={project.course}
              dueDate={project.dueDate}
              progress={project.progress}
              imageUrl={project.imageUrl}
            />
          ))}
        </div>
      </div>
      
      {/* Create Project Modal */}
      <CreateProjectModal isOpen={showCreateModal} onClose={onCloseModal} />
    </main>
  );
};

export default Dashboard;
