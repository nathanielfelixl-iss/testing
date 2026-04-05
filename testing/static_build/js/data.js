const projects = [
  { id: 'proj-crm', name: 'CRM Platform', customer: 'Acme Corp' },
  { id: 'proj-erp', name: 'ERP System', customer: 'GlobalTech Inc' },
  { id: 'proj-mobile', name: 'Mobile App', customer: 'Acme Corp' },
];

const developers = [
  { id: 'dev1', name: 'Naveen', avatar: 'N', role: 'developer', email: 'naveen@company.com' },
  { id: 'dev2', name: 'Vijaykumar', avatar: 'V', role: 'developer', email: 'vijay@company.com' },
  { id: 'dev3', name: 'Dhamu', avatar: 'D', role: 'developer', email: 'dhamu@company.com' },
  { id: 'dev4', name: 'Manic', avatar: 'M', role: 'developer', email: 'manic@company.com' },
  { id: 'dev5', name: 'Priya', avatar: 'P', role: 'developer', email: 'priya@company.com' },
];

const managers = [
  { id: 'mgr1', name: 'Rajesh Kumar', avatar: 'R', role: 'manager', email: 'rajesh@company.com' },
];

const today = '2026-03-10';

const allSprints = [
  {
    id: 'sprint-14', name: 'Sprint 14 - Q1 Release', product: 'CRM Platform',
    customer: 'Acme Corp', projectId: 'proj-crm', createdBy: 'Rajesh Kumar',
    startDate: '2026-03-02', endDate: '2026-03-15', version: 'v2.4.0',
    status: 'Active', totalEstimatedHours: 320, totalSpentHours: 185, completionPercentage: 58,
  },
  {
    id: 'sprint-13', name: 'Sprint 13 - Bug Fixes', product: 'CRM Platform',
    customer: 'Acme Corp', projectId: 'proj-crm', createdBy: 'Rajesh Kumar',
    startDate: '2026-02-16', endDate: '2026-03-01', version: 'v2.3.1',
    status: 'Overdue', totalEstimatedHours: 240, totalSpentHours: 210, completionPercentage: 75,
  },
  {
    id: 'sprint-12', name: 'Sprint 12 - Dashboard', product: 'CRM Platform',
    customer: 'Acme Corp', projectId: 'proj-crm', createdBy: 'Rajesh Kumar',
    startDate: '2026-02-02', endDate: '2026-02-15', version: 'v2.3.0',
    status: 'Completed', totalEstimatedHours: 280, totalSpentHours: 260, completionPercentage: 100,
  },
  {
    id: 'sprint-erp-5', name: 'Sprint 5 - Inventory', product: 'ERP System',
    customer: 'GlobalTech Inc', projectId: 'proj-erp', createdBy: 'Rajesh Kumar',
    startDate: '2026-03-01', endDate: '2026-03-14', version: 'v1.5.0',
    status: 'Active', totalEstimatedHours: 200, totalSpentHours: 90, completionPercentage: 40,
  },
  {
    id: 'sprint-erp-4', name: 'Sprint 4 - Accounting', product: 'ERP System',
    customer: 'GlobalTech Inc', projectId: 'proj-erp', createdBy: 'Rajesh Kumar',
    startDate: '2026-02-15', endDate: '2026-02-28', version: 'v1.4.0',
    status: 'Overdue', totalEstimatedHours: 180, totalSpentHours: 150, completionPercentage: 65,
  },
  {
    id: 'sprint-mob-3', name: 'Sprint 3 - Push Notif', product: 'Mobile App',
    customer: 'Acme Corp', projectId: 'proj-mobile', createdBy: 'Rajesh Kumar',
    startDate: '2026-03-03', endDate: '2026-03-16', version: 'v0.3.0',
    status: 'Active', totalEstimatedHours: 160, totalSpentHours: 55, completionPercentage: 30,
  },
  {
    id: 'sprint-mob-2', name: 'Sprint 2 - Auth Flow', product: 'Mobile App',
    customer: 'Acme Corp', projectId: 'proj-mobile', createdBy: 'Rajesh Kumar',
    startDate: '2026-02-17', endDate: '2026-03-02', version: 'v0.2.0',
    status: 'Overdue', totalEstimatedHours: 140, totalSpentHours: 130, completionPercentage: 80,
  },
];

const allSprintTasks = [
  {
    id: '1', taskId: 'CRM-1042', title: 'Implement user authentication flow',
    assignee: 'Naveen', assigneeId: 'dev1', priority: 'High', status: 'In Progress',
    startDate: '2026-03-02', endDate: '2026-03-06', estimatedHours: 24, spentHours: 18,
    scrumUpdated: true, missingFields: [], module: 'Auth', sprintId: 'sprint-14', projectId: 'proj-crm',
  },
  {
    id: '2', taskId: 'CRM-1043', title: 'Design dashboard analytics widgets',
    assignee: 'Vijaykumar', assigneeId: 'dev2', priority: 'Medium', status: 'Completed',
    startDate: '2026-03-02', endDate: '2026-03-05', estimatedHours: 16, spentHours: 14,
    scrumUpdated: true, missingFields: [], module: 'Dashboard', sprintId: 'sprint-14', projectId: 'proj-crm',
  },
  {
    id: '3', taskId: 'CRM-1044', title: 'Fix payment gateway integration bugs',
    assignee: 'Dhamu', assigneeId: 'dev3', priority: 'High', status: 'Delayed',
    startDate: '2026-03-03', endDate: '2026-03-07', estimatedHours: 20, spentHours: 25,
    scrumUpdated: false, missingFields: ['description'], module: 'Payments', sprintId: 'sprint-14', projectId: 'proj-crm',
  },
  {
    id: '4', taskId: 'CRM-1045', title: 'Create API endpoints for reporting',
    assignee: 'Manic', assigneeId: 'dev4', priority: 'Medium', status: 'In Progress',
    startDate: '2026-03-04', endDate: '2026-03-10', estimatedHours: 32, spentHours: null,
    scrumUpdated: false, missingFields: ['spentHours', 'description'], module: 'Reports', sprintId: 'sprint-14', projectId: 'proj-crm',
  },
  {
    id: '5', taskId: 'CRM-1046', title: 'Optimize database queries for performance',
    assignee: 'Naveen', assigneeId: 'dev1', priority: 'Low', status: 'Not Started',
    startDate: '2026-03-08', endDate: '2026-03-12', estimatedHours: 12, spentHours: null,
    scrumUpdated: true, missingFields: ['spentHours'], module: 'Backend', sprintId: 'sprint-14', projectId: 'proj-crm',
  },
  {
    id: '6', taskId: 'CRM-1047', title: 'Build notification service module',
    assignee: 'Priya', assigneeId: 'dev5', priority: 'High', status: 'In Progress',
    startDate: '2026-03-03', endDate: '2026-03-08', estimatedHours: 28, spentHours: 20,
    scrumUpdated: true, missingFields: [], module: 'Notifications', sprintId: 'sprint-14', projectId: 'proj-crm',
  },
  {
    id: '7', taskId: 'CRM-1048', title: 'Implement email template system',
    assignee: 'Vijaykumar', assigneeId: 'dev2', priority: 'Medium', status: 'Delayed',
    startDate: '2026-03-02', endDate: '2026-03-06', estimatedHours: 18, spentHours: 22,
    scrumUpdated: false, missingFields: [], module: 'Email', sprintId: 'sprint-14', projectId: 'proj-crm',
  },
  {
    id: '8', taskId: 'CRM-1049', title: 'Setup CI/CD pipeline improvements',
    assignee: 'Dhamu', assigneeId: 'dev3', priority: 'Low', status: 'Completed',
    startDate: '2026-03-02', endDate: '2026-03-04', estimatedHours: 10, spentHours: 8,
    scrumUpdated: true, missingFields: [], module: 'DevOps', sprintId: 'sprint-14', projectId: 'proj-crm',
  },
  {
    id: '9', taskId: 'CRM-1050', title: 'Create user onboarding wizard',
    assignee: 'Manic', assigneeId: 'dev4', priority: 'High', status: 'In Progress',
    startDate: '2026-03-05', endDate: '2026-03-11', estimatedHours: 36, spentHours: 12,
    scrumUpdated: true, missingFields: [], module: 'Onboarding', sprintId: 'sprint-14', projectId: 'proj-crm',
  },
  {
    id: '10', taskId: 'CRM-1051', title: 'Refactor legacy customer module',
    assignee: 'Priya', assigneeId: 'dev5', priority: 'Medium', status: 'Not Started',
    startDate: '2026-03-09', endDate: '2026-03-13', estimatedHours: 24, spentHours: null,
    scrumUpdated: false, missingFields: ['spentHours', 'acceptance criteria'], module: 'Customer', sprintId: 'sprint-14', projectId: 'proj-crm',
  },
  {
    id: '11', taskId: 'CRM-1052', title: 'Add export functionality to reports',
    assignee: 'Naveen', assigneeId: 'dev1', priority: 'Medium', status: 'Completed',
    startDate: '2026-03-02', endDate: '2026-03-04', estimatedHours: 8, spentHours: 7,
    scrumUpdated: true, missingFields: [], module: 'Reports', sprintId: 'sprint-14', projectId: 'proj-crm',
  },
  {
    id: '12', taskId: 'CRM-1053', title: 'Implement role-based access control',
    assignee: 'Dhamu', assigneeId: 'dev3', priority: 'High', status: 'In Progress',
    startDate: '2026-03-05', endDate: '2026-03-10', estimatedHours: 30, spentHours: 15,
    scrumUpdated: true, missingFields: [], module: 'Auth', sprintId: 'sprint-14', projectId: 'proj-crm',
  },
  {
    id: '13', taskId: 'CRM-1035', title: 'Customer search optimization',
    assignee: 'Naveen', assigneeId: 'dev1', priority: 'High', status: 'In Progress',
    startDate: '2026-02-16', endDate: '2026-02-28', estimatedHours: 20, spentHours: 18,
    scrumUpdated: false, missingFields: [], module: 'Search', sprintId: 'sprint-13', projectId: 'proj-crm',
  },
  {
    id: '14', taskId: 'CRM-1036', title: 'Fix contact merge duplicates',
    assignee: 'Vijaykumar', assigneeId: 'dev2', priority: 'Medium', status: 'In Progress',
    startDate: '2026-02-18', endDate: '2026-02-26', estimatedHours: 16, spentHours: 20,
    scrumUpdated: false, missingFields: ['description'], module: 'Contacts', sprintId: 'sprint-13', projectId: 'proj-crm',
  },
  {
    id: '15', taskId: 'CRM-1037', title: 'Pipeline drag-and-drop fix',
    assignee: 'Dhamu', assigneeId: 'dev3', priority: 'High', status: 'Completed',
    startDate: '2026-02-16', endDate: '2026-02-22', estimatedHours: 14, spentHours: 12,
    scrumUpdated: true, missingFields: [], module: 'Pipeline', sprintId: 'sprint-13', projectId: 'proj-crm',
  },
  {
    id: '16', taskId: 'CRM-1038', title: 'Bulk email sending feature',
    assignee: 'Manic', assigneeId: 'dev4', priority: 'Medium', status: 'Delayed',
    startDate: '2026-02-20', endDate: '2026-02-28', estimatedHours: 24, spentHours: 28,
    scrumUpdated: false, missingFields: ['spentHours'], module: 'Email', sprintId: 'sprint-13', projectId: 'proj-crm',
  },
  {
    id: '17', taskId: 'CRM-1039', title: 'Lead scoring algorithm update',
    assignee: 'Priya', assigneeId: 'dev5', priority: 'Low', status: 'Completed',
    startDate: '2026-02-16', endDate: '2026-02-20', estimatedHours: 10, spentHours: 9,
    scrumUpdated: true, missingFields: [], module: 'Leads', sprintId: 'sprint-13', projectId: 'proj-crm',
  },
  {
    id: '18', taskId: 'ERP-301', title: 'Inventory stock level alerts',
    assignee: 'Naveen', assigneeId: 'dev1', priority: 'High', status: 'In Progress',
    startDate: '2026-03-01', endDate: '2026-03-10', estimatedHours: 28, spentHours: 15,
    scrumUpdated: true, missingFields: [], module: 'Inventory', sprintId: 'sprint-erp-5', projectId: 'proj-erp',
  },
  {
    id: '19', taskId: 'ERP-302', title: 'Purchase order workflow',
    assignee: 'Dhamu', assigneeId: 'dev3', priority: 'Medium', status: 'Not Started',
    startDate: '2026-03-05', endDate: '2026-03-12', estimatedHours: 20, spentHours: null,
    scrumUpdated: false, missingFields: ['spentHours'], module: 'Procurement', sprintId: 'sprint-erp-5', projectId: 'proj-erp',
  },
  {
    id: '20', taskId: 'ERP-303', title: 'Warehouse location mapping',
    assignee: 'Manic', assigneeId: 'dev4', priority: 'High', status: 'In Progress',
    startDate: '2026-03-02', endDate: '2026-03-09', estimatedHours: 24, spentHours: 10,
    scrumUpdated: true, missingFields: [], module: 'Warehouse', sprintId: 'sprint-erp-5', projectId: 'proj-erp',
  },
  {
    id: '21', taskId: 'ERP-280', title: 'GL journal entry automation',
    assignee: 'Vijaykumar', assigneeId: 'dev2', priority: 'High', status: 'In Progress',
    startDate: '2026-02-15', endDate: '2026-02-25', estimatedHours: 30, spentHours: 35,
    scrumUpdated: false, missingFields: [], module: 'Accounting', sprintId: 'sprint-erp-4', projectId: 'proj-erp',
  },
  {
    id: '22', taskId: 'ERP-281', title: 'Tax calculation module',
    assignee: 'Priya', assigneeId: 'dev5', priority: 'Medium', status: 'Delayed',
    startDate: '2026-02-18', endDate: '2026-02-27', estimatedHours: 22, spentHours: 26,
    scrumUpdated: false, missingFields: ['description'], module: 'Tax', sprintId: 'sprint-erp-4', projectId: 'proj-erp',
  },
  {
    id: '23', taskId: 'MOB-150', title: 'Push notification service integration',
    assignee: 'Naveen', assigneeId: 'dev1', priority: 'High', status: 'In Progress',
    startDate: '2026-03-03', endDate: '2026-03-12', estimatedHours: 24, spentHours: 8,
    scrumUpdated: true, missingFields: [], module: 'Notifications', sprintId: 'sprint-mob-3', projectId: 'proj-mobile',
  },
  {
    id: '24', taskId: 'MOB-151', title: 'Deep link handling',
    assignee: 'Manic', assigneeId: 'dev4', priority: 'Medium', status: 'Not Started',
    startDate: '2026-03-08', endDate: '2026-03-14', estimatedHours: 16, spentHours: null,
    scrumUpdated: false, missingFields: ['spentHours'], module: 'Navigation', sprintId: 'sprint-mob-3', projectId: 'proj-mobile',
  },
  {
    id: '25', taskId: 'MOB-140', title: 'Biometric auth implementation',
    assignee: 'Dhamu', assigneeId: 'dev3', priority: 'High', status: 'In Progress',
    startDate: '2026-02-17', endDate: '2026-02-28', estimatedHours: 30, spentHours: 28,
    scrumUpdated: false, missingFields: [], module: 'Auth', sprintId: 'sprint-mob-2', projectId: 'proj-mobile',
  },
  {
    id: '26', taskId: 'MOB-141', title: 'Social login OAuth flow',
    assignee: 'Priya', assigneeId: 'dev5', priority: 'Medium', status: 'Completed',
    startDate: '2026-02-17', endDate: '2026-02-24', estimatedHours: 18, spentHours: 16,
    scrumUpdated: true, missingFields: [], module: 'Auth', sprintId: 'sprint-mob-2', projectId: 'proj-mobile',
  },
];

const Helpers = {
  getSprintDisplayStatus: (sprint) => {
    if (sprint.status === 'Completed') return 'Completed';
    if (sprint.status === 'Planned') return 'Planned';
    if (sprint.endDate < today && sprint.status !== 'Completed') return 'Overdue';
    return sprint.status;
  },

  getTasksForSprint: (sprintId) => allSprintTasks.filter(t => t.sprintId === sprintId),
  getTasksForProject: (projectId) => allSprintTasks.filter(t => t.projectId === projectId),
  getSprintsForProject: (projectId) => allSprints.filter(s => s.projectId === projectId),
  getTasksForDeveloper: (devId, tasks) => (tasks || allSprintTasks).filter(t => t.assigneeId === devId),
  getDelayedTasks: (tasks) => tasks.filter(t => t.status === 'Delayed' || (t.endDate < today && t.status !== 'Completed')),
  getMissingFieldTasks: (tasks) => tasks.filter(t => t.missingFields.length > 0 || t.spentHours === null),
  getScrumNotUpdated: (tasks) => tasks.filter(t => !t.scrumUpdated && t.status !== 'Completed'),
  getOngoingTasks: (tasks) => tasks.filter(t => t.status === 'In Progress'),

  getDevStats: (devId, tasks) => {
    const devTasks = Helpers.getTasksForDeveloper(devId, tasks);
    const totalEst = devTasks.reduce((s, t) => s + t.estimatedHours, 0);
    const totalSpent = devTasks.reduce((s, t) => s + (t.spentHours || 0), 0);
    const completed = devTasks.filter(t => t.status === 'Completed').length;
    const delayed = Helpers.getDelayedTasks(devTasks).length;
    const missing = Helpers.getMissingFieldTasks(devTasks).length;
    const scrumMissing = Helpers.getScrumNotUpdated(devTasks).length;
    return { totalEst, totalSpent, completed, total: devTasks.length, delayed, missing, scrumMissing };
  },

  getOverdueSprints: (projectId) => {
    const sprints = projectId ? Helpers.getSprintsForProject(projectId) : allSprints;
    return sprints.filter(s => Helpers.getSprintDisplayStatus(s) === 'Overdue');
  }
};

window.DevFlowData = {
  projects,
  developers,
  managers,
  allSprints,
  allSprintTasks,
  Helpers,
  today
};
