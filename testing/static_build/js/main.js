const AppState = {
  role: 'manager',
  currentUserId: 'mgr1',
  currentUserName: 'Rajesh Kumar',
  selectedProjectId: 'proj-crm',
  selectedSprintId: 'sprint-14',
  taskFilter: 'delayed',
  filterUserId: null,
  lastUpdated: new Date().toLocaleString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  }),

  init: () => {
    AppState.render();
    // Re-render every minute to update the time
    setInterval(() => {
      AppState.lastUpdated = new Date().toLocaleString('en-US', {
        month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
      });
      AppState.render();
    }, 60000);
  },

  setRole: (role) => {
    AppState.role = role;
    if (role === 'developer') {
      AppState.currentUserId = 'dev1';
      AppState.currentUserName = 'Naveen';
    } else {
      AppState.currentUserId = 'mgr1';
      AppState.currentUserName = 'Rajesh Kumar';
    }
    AppState.render();
  },

  setProject: (id) => {
    AppState.selectedProjectId = id;
    AppState.selectedSprintId = null;
    AppState.render();
  },

  setSprint: (id) => {
    AppState.selectedSprintId = id;
    AppState.render();
  },

  setTaskFilter: (filter) => {
    AppState.taskFilter = filter;
    AppState.render();
  },

  render: () => {
    const data = window.DevFlowData;
    const comps = window.DevFlowComponents;
    const helpers = data.Helpers;

    // Derived Data
    const availableProjects = data.projects;
    const availableSprints = AppState.selectedProjectId ? helpers.getSprintsForProject(AppState.selectedProjectId) : data.allSprints;
    
    let activeSprint = null;
    if (AppState.selectedSprintId) {
      activeSprint = data.allSprints.find(s => s.id === AppState.selectedSprintId);
    } else if (AppState.selectedProjectId) {
      const projSprints = helpers.getSprintsForProject(AppState.selectedProjectId);
      activeSprint = projSprints.find(s => s.status === 'Active') || projSprints[0] || null;
    } else {
      activeSprint = data.allSprints.find(s => s.status === 'Active') || null;
    }

    let filteredTasks;
    if (AppState.selectedSprintId) {
      filteredTasks = helpers.getTasksForSprint(AppState.selectedSprintId);
    } else if (AppState.selectedProjectId) {
      filteredTasks = helpers.getTasksForProject(AppState.selectedProjectId);
    } else {
      filteredTasks = data.allSprintTasks;
    }

    if (AppState.role === 'developer') {
      filteredTasks = helpers.getTasksForDeveloper(AppState.currentUserId, filteredTasks);
    }

    const delayedTasks = helpers.getDelayedTasks(filteredTasks);
    const missingFieldTasks = helpers.getMissingFieldTasks(filteredTasks);
    const scrumNotUpdated = helpers.getScrumNotUpdated(filteredTasks);
    const ongoingTasks = helpers.getOngoingTasks(filteredTasks);

    // Filter Tasks for Table
    let displayTasks = filteredTasks;
    if (AppState.filterUserId) {
      displayTasks = displayTasks.filter(t => t.assigneeId === AppState.filterUserId);
    }

    switch (AppState.taskFilter) {
      case 'delayed':
        displayTasks = helpers.getDelayedTasks(displayTasks);
        break;
      case 'at-risk':
        displayTasks = displayTasks.filter(t => t.status === 'In Progress' && t.spentHours !== null && t.spentHours > t.estimatedHours * 0.8);
        break;
      case 'in-progress':
        displayTasks = displayTasks.filter(t => t.status === 'In Progress');
        break;
      case 'completed':
        displayTasks = displayTasks.filter(t => t.status === 'Completed');
        break;
    }

    // Manager only data
    const devData = data.developers.map(dev => {
      const stats = helpers.getDevStats(dev.id, filteredTasks);
      const scrumPct = stats.total > 0 ? Math.round(((stats.total - stats.scrumMissing) / stats.total) * 100) : 100;
      const hoursPct = stats.total > 0 ? Math.round(((stats.total - stats.missing) / stats.total) * 100) : 100;
      const overallPct = Math.round((scrumPct + hoursPct) / 2);
      const utilization = stats.totalEst > 0 ? Math.round((stats.totalSpent / stats.totalEst) * 100) : 0;
      const overloaded = utilization > 100;
      return { dev, stats, scrumPct, hoursPct, overallPct, utilization, overloaded };
    }).filter(d => d.stats.total > 0);

    // Assemble components
    const isCumulative = !AppState.selectedSprintId;
    
    // Update main container
    const root = document.getElementById('app-root');
    root.innerHTML = `
      <div class="flex min-h-screen w-full bg-background relative overflow-hidden">
        ${comps.renderSidebar(AppState.role)}
        <div class="flex-1 flex flex-col min-h-screen">
          ${comps.renderTopBar(availableProjects, AppState.selectedProjectId, availableSprints, AppState.selectedSprintId)}
          <main class="flex-1 p-4 md:p-6 space-y-6 overflow-auto animate-in fade-in slide-in-from-bottom-2 duration-500">
            ${comps.renderCriticalHealth(delayedTasks.length, missingFieldTasks.length, scrumNotUpdated.length)}
            
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div class="lg:col-span-2 space-y-6">
                ${comps.renderSprintHero(activeSprint, isCumulative, filteredTasks, AppState.lastUpdated)}
              </div>
              <div class="lg:col-span-1">
                ${comps.renderAlerts(delayedTasks, missingFieldTasks, scrumNotUpdated)}
              </div>
            </div>

            ${AppState.role === 'manager' ? comps.renderInsights(devData) : ''}
            
            <div class="space-y-4">
               <h3 class="text-sm font-bold flex items-center gap-2">
                 <i data-lucide="layers" class="h-4 w-4 text-primary"></i>
                 Task Intelligence
               </h3>
               ${comps.renderTaskTable(displayTasks, AppState.taskFilter)}
            </div>

            <div class="pt-4">
              ${comps.renderOngoingTasks(ongoingTasks)}
            </div>
          </main>
        </div>
      </div>
    `;

    // Process Lucide icons
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }
};

window.AppState = AppState;
document.addEventListener('DOMContentLoaded', AppState.init);
