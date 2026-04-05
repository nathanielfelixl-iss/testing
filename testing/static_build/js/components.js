const Components = {
  renderBadge: (text, variant = 'default', className = '') => {
    let colors = 'bg-primary text-primary-foreground hover:bg-primary/80';
    if (variant === 'secondary') colors = 'bg-secondary text-secondary-foreground hover:bg-secondary/80';
    if (variant === 'destructive') colors = 'bg-destructive text-destructive-foreground hover:bg-destructive/80';
    if (variant === 'outline') colors = 'text-foreground border border-input hover:bg-accent hover:text-accent-foreground';
    if (variant === 'success') colors = 'bg-success/15 text-success border-0';
    if (variant === 'warning') colors = 'bg-warning/15 text-warning border-0';

    return `<span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${colors} ${className}">${text}</span>`;
  },

  renderAvatar: (initials, className = '') => {
    return `
      <div class="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full ${className}">
        <div class="flex h-full w-full items-center justify-center rounded-full bg-muted font-bold text-sm">
          ${initials}
        </div>
      </div>
    `;
  },

  renderSidebar: (currentRole) => {
    const isManager = currentRole === 'manager';
    return `
      <aside class="w-64 bg-sidebar border-r flex flex-col h-screen shrink-0 hidden md:flex">
        <div class="p-6">
          <div class="flex items-center gap-2 font-bold text-xl text-primary">
            <i data-lucide="zap" class="h-6 w-6"></i>
            DevFlow
          </div>
        </div>
        <nav class="flex-1 px-4 space-y-1">
          <a href="#" class="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary font-medium">
            <i data-lucide="layout-dashboard" class="h-4 w-4"></i>
            Dashboard
          </a>
          <a href="#" class="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-all">
            <i data-lucide="layers" class="h-4 w-4"></i>
            Projects
          </a>
          <a href="#" class="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-all">
            <i data-lucide="users" class="h-4 w-4"></i>
            Teams
          </a>
          <a href="#" class="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-all">
            <i data-lucide="settings" class="h-4 w-4"></i>
            Settings
          </a>
        </nav>
        <div class="p-4 mt-auto border-t">
          <div class="p-3 bg-accent/50 rounded-xl space-y-3">
             <p class="text-[10px] uppercase font-bold text-muted-foreground/70 tracking-wider">Switch View</p>
             <div class="flex p-0.5 bg-background rounded-lg border">
                <button onclick="AppState.setRole('manager')" class="flex-1 px-2 py-1.5 text-[10px] font-bold rounded-md transition-all ${isManager ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}">MANAGER</button>
                <button onclick="AppState.setRole('developer')" class="flex-1 px-2 py-1.5 text-[10px] font-bold rounded-md transition-all ${!isManager ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}">DEVELOPER</button>
             </div>
          </div>
        </div>
      </aside>
    `;
  },

  renderTopBar: (projects, selectedProjectId, sprints, selectedSprintId) => {
    const projectOptions = projects.map(p => `<option value="${p.id}" ${p.id === selectedProjectId ? 'selected' : ''}>${p.name}</option>`).join('');
    const sprintOptions = sprints.map(s => `<option value="${s.id}" ${s.id === selectedSprintId ? 'selected' : ''}>${s.name}</option>`).join('');

    return `
      <header class="h-16 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10 flex items-center justify-between px-4 md:px-6">
        <div class="flex items-center gap-4">
          <div class="flex items-center gap-2">
            <select onchange="AppState.setProject(this.value)" class="bg-transparent text-sm font-semibold border-none focus:ring-0 cursor-pointer">
              <option value="">All Projects</option>
              ${projectOptions}
            </select>
            <i data-lucide="chevron-right" class="h-4 w-4 text-muted-foreground"></i>
            <select onchange="AppState.setSprint(this.value)" class="bg-transparent text-sm font-semibold border-none focus:ring-0 cursor-pointer">
              <option value="">All Sprints</option>
              ${sprintOptions}
            </select>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <div class="text-right hidden sm:block">
            <p class="text-xs font-bold leading-none">${AppState.currentUserName}</p>
            <p class="text-[10px] text-muted-foreground capitalize">${AppState.role}</p>
          </div>
          ${Components.renderAvatar(AppState.currentUserName[0], 'h-8 w-8 gradient-primary text-primary-foreground')}
        </div>
      </header>
    `;
  },

  renderCriticalHealth: (delayedCount, missingCount, scrumCount) => {
    return `
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div class="bg-destructive/10 border border-destructive/20 rounded-xl p-3 flex items-center gap-3">
          <div class="h-10 w-10 bg-destructive/20 rounded-full flex items-center justify-center text-destructive">
            <i data-lucide="alert-circle" class="h-5 w-5"></i>
          </div>
          <div>
            <p class="text-2xl font-bold text-destructive">${delayedCount}</p>
            <p class="text-[10px] font-medium text-destructive/80 uppercase">Delayed Tasks</p>
          </div>
        </div>
        <div class="bg-warning/10 border border-warning/20 rounded-xl p-3 flex items-center gap-3">
          <div class="h-10 w-10 bg-warning/20 rounded-full flex items-center justify-center text-warning">
            <i data-lucide="file-warning" class="h-5 w-5"></i>
          </div>
          <div>
            <p class="text-2xl font-bold text-warning">${missingCount}</p>
            <p class="text-[10px] font-medium text-warning/80 uppercase">Missing Fields</p>
          </div>
        </div>
        <div class="bg-primary/10 border border-primary/20 rounded-xl p-3 flex items-center gap-3">
          <div class="h-10 w-10 bg-primary/20 rounded-full flex items-center justify-center text-primary">
            <i data-lucide="clock" class="h-5 w-5"></i>
          </div>
          <div>
            <p class="text-2xl font-bold text-primary">${scrumCount}</p>
            <p class="text-[10px] font-medium text-primary/80 uppercase">Scrum Updates Missing</p>
          </div>
        </div>
      </div>
    `;
  },

  renderSprintHero: (activeSprint, isCumulative, tasks, lastUpdated) => {
    const totalEst = isCumulative ? tasks.reduce((s, t) => s + t.estimatedHours, 0) : activeSprint?.totalEstimatedHours || 0;
    const totalSpent = isCumulative ? tasks.reduce((s, t) => s + (t.spentHours || 0), 0) : activeSprint?.totalSpentHours || 0;
    const completedCount = tasks.filter(t => t.status === 'Completed').length;
    const completionPct = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;
    const sprintStatus = activeSprint ? window.DevFlowData.Helpers.getSprintDisplayStatus(activeSprint) : null;
    const isOverdue = sprintStatus === 'Overdue';
    const deviation = totalEst > 0 ? Math.round(((totalSpent - totalEst) / totalEst) * 100) : 0;

    let expectedPct = 50;
    if (activeSprint && !isCumulative) {
      const start = new Date(activeSprint.startDate).getTime();
      const end = new Date(activeSprint.endDate).getTime();
      const now = new Date(window.DevFlowData.today).getTime();
      expectedPct = Math.min(100, Math.max(0, Math.round(((now - start) / (end - start)) * 100)));
    }

    const progressDelta = completionPct - expectedPct;
    const riskLevel = isOverdue ? 'Critical' : progressDelta < -20 ? 'High' : progressDelta < -5 ? 'Medium' : 'Low';
    const riskColors = { Critical: 'bg-destructive', High: 'bg-destructive/80', Medium: 'bg-warning', Low: 'bg-success' };

    return `
      <div class="rounded-xl p-5 text-primary-foreground ${isOverdue ? 'bg-destructive' : 'gradient-header'}">
        <div class="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div class="flex-1">
            <div class="flex items-center gap-2 mb-1">
              <i data-lucide="zap" class="h-5 w-5"></i>
              <h2 class="text-lg font-bold">${activeSprint ? activeSprint.name : isCumulative ? 'All Sprints Overview' : 'Dashboard'}</h2>
              ${activeSprint ? `<span class="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold bg-primary-foreground/20 text-primary-foreground">${isOverdue ? 'OVERDUE' : activeSprint.version}</span>` : ''}
            </div>
            <p class="text-sm text-primary-foreground/80 mb-3">${activeSprint ? `${activeSprint.product} • ${activeSprint.customer}` : `${tasks.length} tasks across sprints`}</p>
            <div class="flex flex-wrap items-center gap-4 text-xs font-medium">
              ${activeSprint && !isCumulative ? `<span>${activeSprint.startDate} → ${activeSprint.endDate}</span>` : ''}
              <span>${totalSpent}h / ${totalEst}h</span>
              <span class="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold ${riskColors[riskLevel]} text-white">Risk: ${riskLevel}</span>
            </div>
          </div>
          <div class="flex gap-6 text-center">
            <div><p class="text-2xl font-bold">${completionPct}%</p><p class="text-[10px] opacity-70 uppercase tracking-wider">Progress</p></div>
            <div><p class="text-2xl font-bold">${deviation > 0 ? '+' : ''}${deviation}%</p><p class="text-[10px] opacity-70 uppercase tracking-wider">Deviation</p></div>
            ${!isCumulative ? `<div><p class="text-2xl font-bold">${expectedPct}%</p><p class="text-[10px] opacity-70 uppercase tracking-wider">Expected</p></div>` : ''}
          </div>
        </div>
        <div class="mt-4 relative pt-4">
          <div class="flex items-center justify-between text-[10px] mb-2 font-bold opacity-80 uppercase tracking-wider">
            <span>Sprint Progress vs Expected</span>
            <span>Last Updated: ${lastUpdated}</span>
          </div>
          <div class="relative h-2.5 w-full bg-primary-foreground/20 rounded-full overflow-hidden">
            <div class="h-full bg-primary-foreground transition-all duration-500" style="width: ${completionPct}%"></div>
          </div>
          ${!isCumulative ? `<div class="absolute top-0 bottom-0 w-0.5 bg-primary-foreground/50 z-10" style="left: ${expectedPct}%" title="Expected: ${expectedPct}%"></div>` : ''}
        </div>
      </div>
    `;
  },

  renderAlerts: (delayedTasks, missingFieldTasks, scrumNotUpdated) => {
    const allAlerts = [
      ...delayedTasks.map(t => ({ task: t, type: 'Delayed', icon: 'clock', color: 'text-destructive', bgColor: 'bg-destructive/10' })),
      ...scrumNotUpdated.map(t => ({ task: t, type: 'No Scrum', icon: 'message-square', color: 'text-primary', bgColor: 'bg-primary/10' })),
      ...missingFieldTasks.map(t => ({ task: t, type: 'Missing Data', icon: 'file-warning', color: 'text-warning', bgColor: 'bg-warning/10' }))
    ].slice(0, 5);

    return `
      <div class="rounded-xl border bg-card text-card-foreground shadow-sm h-full">
        <div class="p-4 border-b flex items-center justify-between">
          <h3 class="text-sm font-bold flex items-center gap-2">
            <i data-lucide="bell" class="h-4 w-4 text-primary"></i>
            Actionable Alerts
          </h3>
          <span class="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">${allAlerts.length} Active</span>
        </div>
        <div class="p-2 space-y-1">
          ${allAlerts.map(a => `
            <div class="group flex items-start gap-3 p-2 rounded-lg hover:bg-accent transition-colors cursor-pointer border border-transparent hover:border-border">
              <div class="h-8 w-8 rounded-full ${a.bgColor} ${a.color} flex items-center justify-center shrink-0">
                <i data-lucide="${a.icon}" class="h-4 w-4"></i>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between gap-2">
                  <p class="text-[10px] font-bold uppercase ${a.color}">${a.type}</p>
                  <p class="text-[10px] text-muted-foreground whitespace-nowrap">${a.task.taskId}</p>
                </div>
                <p class="text-xs font-medium truncate">${a.task.title}</p>
                <div class="flex items-center gap-2 mt-1">
                   ${Components.renderAvatar(a.task.assignee[0], 'h-4 w-4')}
                   <span class="text-[10px] text-muted-foreground">${a.task.assignee}</span>
                </div>
              </div>
            </div>
          `).join('')}
          ${allAlerts.length === 0 ? '<p class="text-center py-8 text-xs text-muted-foreground">No alerts found</p>' : ''}
        </div>
      </div>
    `;
  },

  renderTaskTable: (tasks, filter) => {
    const tabs = [
      { id: 'all', label: 'All Tasks' },
      { id: 'delayed', label: 'Delayed' },
      { id: 'at-risk', label: 'At Risk' },
      { id: 'in-progress', label: 'Running' },
      { id: 'completed', label: 'Closed' }
    ];

    const tabHtml = tabs.map(t => `
      <button onclick="AppState.setTaskFilter('${t.id}')" class="px-4 py-2 text-xs font-bold transition-all border-b-2 ${filter === t.id ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'}">
        ${t.label}
      </button>
    `).join('');

    const priorityColors = { High: 'bg-destructive/15 text-destructive', Medium: 'bg-warning/15 text-warning', Low: 'bg-success/15 text-success' };

    const rows = tasks.map(t => `
      <tr class="group hover:bg-accent/30 transition-colors border-b last:border-0">
        <td class="p-4 align-middle">
          <div class="flex flex-col">
            <span class="text-[10px] font-bold text-muted-foreground opacity-70">${t.taskId}</span>
            <span class="text-xs font-bold leading-tight group-hover:text-primary transition-colors">${t.title}</span>
            <span class="text-[10px] text-muted-foreground mt-0.5">${t.module}</span>
          </div>
        </td>
        <td class="p-4 align-middle">
          <div class="flex items-center gap-2">
            ${Components.renderAvatar(t.assignee[0], 'h-6 w-6 gradient-primary text-primary-foreground')}
            <span class="text-[11px] font-medium whitespace-nowrap">${t.assignee}</span>
          </div>
        </td>
        <td class="p-4 align-middle">
          <span class="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold ${priorityColors[t.priority]}">${t.priority}</span>
        </td>
        <td class="p-4 align-middle">
          <div class="flex flex-col items-start gap-1">
             <span class="text-[11px] font-bold">${t.status}</span>
             ${t.spentHours ? `<div class="w-16 h-1 bg-muted rounded-full overflow-hidden"><div class="h-full bg-primary" style="width: ${Math.min((t.spentHours / t.estimatedHours) * 100, 100)}%"></div></div>` : ''}
          </div>
        </td>
        <td class="p-4 align-middle">
          <div class="flex flex-col text-[10px]">
            <span class="font-bold">${t.spentHours || 0}h / ${t.estimatedHours}h</span>
            <span class="text-muted-foreground">${t.endDate}</span>
          </div>
        </td>
        <td class="p-4 align-middle text-right">
           <button class="h-7 w-7 rounded-md border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all">
             <i data-lucide="eye" class="h-3.5 w-3.5"></i>
           </button>
        </td>
      </tr>
    `).join('');

    return `
      <div class="rounded-xl border bg-card text-card-foreground shadow-sm">
        <div class="border-b px-4 flex items-center justify-between bg-accent/10">
          <div class="flex items-center overflow-x-auto no-scrollbar">
            ${tabHtml}
          </div>
          <div class="flex items-center gap-2 py-2">
            <span class="text-[10px] font-bold text-muted-foreground">${tasks.length} Results</span>
            <button class="h-7 w-7 rounded-md border flex items-center justify-center">
              <i data-lucide="filter" class="h-3.5 w-3.5"></i>
            </button>
          </div>
        </div>
        <div class="relative w-full overflow-auto">
          <table class="w-full caption-bottom text-sm">
            <thead class="bg-muted/30">
              <tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                <th class="h-10 px-4 text-left align-middle font-bold text-muted-foreground text-[10px] uppercase tracking-wider">Task Details</th>
                <th class="h-10 px-4 text-left align-middle font-bold text-muted-foreground text-[10px] uppercase tracking-wider">Assignee</th>
                <th class="h-10 px-4 text-left align-middle font-bold text-muted-foreground text-[10px] uppercase tracking-wider">Priority</th>
                <th class="h-10 px-4 text-left align-middle font-bold text-muted-foreground text-[10px] uppercase tracking-wider">Status</th>
                <th class="h-10 px-4 text-left align-middle font-bold text-muted-foreground text-[10px] uppercase tracking-wider">Timeline</th>
                <th class="h-10 px-4 align-middle font-bold text-muted-foreground text-[10px] text-right uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody class="[&_tr:last-child]:border-0">
              ${rows}
              ${tasks.length === 0 ? '<tr><td colspan="6" class="p-8 text-center text-xs text-muted-foreground">No tasks found for this filter</td></tr>' : ''}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  renderOngoingTasks: (tasks) => {
    return `
      <div class="rounded-xl border bg-card text-card-foreground shadow-sm">
        <div class="p-4 border-b flex items-center justify-between">
          <h3 class="text-sm font-bold flex items-center gap-2">
            <i data-lucide="activity" class="h-4 w-4 text-primary"></i>
            Ongoing Work
          </h3>
        </div>
        <div class="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          ${tasks.map(t => `
            <div class="p-4 rounded-xl border bg-accent/10 hover:bg-accent/20 transition-all cursor-pointer group">
              <div class="flex justify-between items-start mb-2">
                 <span class="text-[10px] font-bold text-muted-foreground">${t.taskId}</span>
                 <span class="h-1.5 w-1.5 rounded-full bg-primary animate-pulse"></span>
              </div>
              <p class="text-xs font-bold mb-3 group-hover:text-primary transition-colors">${t.title}</p>
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  ${Components.renderAvatar(t.assignee[0], 'h-5 w-5')}
                  <span class="text-[10px] text-muted-foreground">${t.assignee}</span>
                </div>
                <span class="text-[10px] font-bold bg-background px-2 py-1 rounded-md border">${t.spentHours || 0}h / ${t.estimatedHours}h</span>
              </div>
            </div>
          `).join('')}
          ${tasks.length === 0 ? '<p class="col-span-full py-8 text-center text-xs text-muted-foreground">No ongoing tasks found</p>' : ''}
        </div>
      </div>
    `;
  },

  renderInsights: (devData) => {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div class="rounded-xl border bg-card text-card-foreground shadow-sm">
          <div class="p-4 border-b">
             <h3 class="text-sm font-bold flex items-center gap-2">
               <i data-lucide="shield-check" class="h-4 w-4 text-primary"></i>
               Compliance Tracker
             </h3>
          </div>
          <div class="p-4 space-y-4">
            ${devData.map(({ dev, overallPct, scrumPct, hoursPct }) => {
              const status = overallPct >= 80 ? 'Compliant' : 'Attention';
              const statusColor = status === 'Compliant' ? 'bg-success/15 text-success' : 'bg-warning/15 text-warning';
              const progressColor = overallPct < 80 ? 'bg-warning' : 'bg-success';

              return `
                <div class="flex items-center gap-3">
                  ${Components.renderAvatar(dev.avatar, 'h-8 w-8 gradient-primary text-primary-foreground')}
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between mb-1">
                      <span class="text-xs font-bold">${dev.name}</span>
                      <span class="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold ${statusColor}">${status}</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <div class="h-1.5 flex-1 bg-muted rounded-full overflow-hidden">
                        <div class="h-full ${progressColor}" style="width: ${overallPct}%"></div>
                      </div>
                      <span class="text-[10px] font-bold w-8 text-right">${overallPct}%</span>
                    </div>
                    <div class="flex gap-4 mt-1">
                      <span class="text-[9px] text-muted-foreground uppercase font-bold tracking-wider">Scrum: ${scrumPct}%</span>
                      <span class="text-[9px] text-muted-foreground uppercase font-bold tracking-wider">Hours: ${hoursPct}%</span>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="rounded-xl border bg-card text-card-foreground shadow-sm">
          <div class="p-4 border-b">
             <h3 class="text-sm font-bold flex items-center gap-2">
               <i data-lucide="bar-chart-3" class="h-4 w-4 text-primary"></i>
               Team Workload
             </h3>
          </div>
          <div class="p-4 space-y-4">
            ${devData.map(({ dev, stats, utilization, overloaded }) => (
              `<div class="flex items-center gap-3">
                ${Components.renderAvatar(dev.avatar, 'h-8 w-8 gradient-primary text-primary-foreground')}
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between mb-1">
                    <span class="text-xs font-bold">${dev.name}</span>
                    <span class="text-[10px] text-muted-foreground font-medium">${stats.total} tasks • ${stats.totalSpent}h / ${stats.totalEst}h</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <div class="h-1.5 flex-1 bg-muted rounded-full overflow-hidden">
                       <div class="h-full ${overloaded ? 'bg-destructive' : 'bg-primary'}" style="width: ${Math.min(utilization, 100)}%"></div>
                    </div>
                    <span class="text-[10px] font-bold w-8 text-right ${overloaded ? 'text-destructive' : ''}">${utilization}%</span>
                  </div>
                  ${overloaded ? '<span class="inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-bold bg-destructive text-destructive-foreground mt-1 uppercase tracking-wider">Overloaded</span>' : ''}
                </div>
              </div>`
            )).join('')}
          </div>
        </div>
      </div>
    `;
  }
};

window.DevFlowComponents = Components;
