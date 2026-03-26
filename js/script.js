// ===== STATE =====
const state = {
  role: null,
  activeTab: null,
  sidebarOpen: true,
  user: null,
  docs: [],
  logs: [],
  notifications: [],
  skillRatings: {},
  skillAnalysis: '',
  jobMatches: [],
  isAnalyzing: false,
  editingProfile: false,
  profileData: null,
  backups: [],
  events: [],
  uploadedFiles: [],
};

// ===== MOCK DATA =====
const mockDocs = [
  { id: '1', type: 'Resume', status: 'Approved', dateSubmitted: '2025-11-01', content: 'Professional resume submitted for OJT application.', hoursRendered: 0 },
  { id: '2', type: 'MOA', status: 'Approved', dateSubmitted: '2025-11-05', content: 'Memorandum of Agreement signed with host company.', hoursRendered: 0 },
  { id: '3', type: 'DTR', status: 'Pending', dateSubmitted: '2025-11-15', content: 'Daily time record for November 1-15 period.', hoursRendered: 80 },
  { id: '4', type: 'Journal', status: 'Returned', dateSubmitted: '2025-11-20', content: 'Weekly journal documenting learning experiences at the company.', hoursRendered: 0 },
  { id: '5', type: 'DTR', status: 'Approved', dateSubmitted: '2025-12-01', content: 'Daily time record for November 16-30 period.', hoursRendered: 80 },
  { id: '6', type: 'Journal', status: 'Pending', dateSubmitted: '2025-12-10', content: 'Monthly accomplishment journal for December.', hoursRendered: 0 },
];
const mockLogs = [
  { id: 'l1', action: 'Document Uploaded', details: 'Submitted a new Journal', timestamp: '2025-12-10T09:30:00Z', authorUid: 'mock-student-123', userUid: 'mock-student-123' },
  { id: 'l2', action: 'Profile Updated', details: 'Contact number was updated', timestamp: '2025-12-08T14:20:00Z', authorUid: 'mock-student-123', userUid: 'mock-student-123' },
  { id: 'l3', action: 'Document Uploaded', details: 'Submitted a new DTR', timestamp: '2025-12-01T10:00:00Z', authorUid: 'mock-student-123', userUid: 'mock-student-123' },
  { id: 'l4', action: 'Skills Evaluation', details: 'AI skill analysis completed', timestamp: '2025-11-28T16:45:00Z', authorUid: 'mock-student-123', userUid: 'mock-student-123' },
];
const mockNotifications = [
  { id: 'n1', title: 'Document Approved', message: 'Your MOA has been approved by your adviser. You may proceed with your OJT.', type: 'status_update', status: 'unread', timestamp: '2025-12-09T08:00:00Z' },
  { id: 'n2', title: 'Deadline Reminder', message: 'Your final DTR submission is due by December 20, 2025.', type: 'deadline', status: 'unread', timestamp: '2025-12-05T10:00:00Z' },
  { id: 'n3', title: 'Document Returned', message: 'Your Journal has been returned for revisions. Please check the feedback.', type: 'status_update', status: 'read', timestamp: '2025-11-22T14:30:00Z' },
  { id: 'n4', title: 'System Announcement', message: 'PractiAI has been updated with new features. Check the skills evaluation module!', type: 'announcement', status: 'read', timestamp: '2025-11-15T09:00:00Z' },
];
const mockUsers = [
  { uid: 'u1', name: 'Maria Santos', email: 'maria@sti.edu.ph', role: 'student', program: 'BSIT', section: 'IT401', status: 'active', profilePhoto: 'https://picsum.photos/seed/maria/200/200' },
  { uid: 'u2', name: 'Juan Dela Cruz', email: 'juan@sti.edu.ph', role: 'student', program: 'BSCS', section: 'CS301', status: 'active', profilePhoto: 'https://picsum.photos/seed/juan/200/200' },
  { uid: 'u3', name: 'Ana Reyes', email: 'ana@sti.edu.ph', role: 'adviser', program: 'BSIT', section: 'Faculty', status: 'active', profilePhoto: 'https://picsum.photos/seed/ana/200/200' },
  { uid: 'u4', name: 'Pedro Lim', email: 'pedro@sti.edu.ph', role: 'student', program: 'BSIS', section: 'IS201', status: 'deactivated', profilePhoto: 'https://picsum.photos/seed/pedro/200/200' },
  { uid: 'u5', name: 'System Admin', email: 'admin@sti.edu.ph', role: 'admin', program: 'N/A', section: 'Admin', status: 'active', profilePhoto: 'https://picsum.photos/seed/admin/200/200' },
];
const mockBackups = [
  { id: 'b1', filename: 'backup_1733500000.json', timestamp: '2025-12-06T12:00:00Z', size: '382 KB', status: 'success', createdBy: 'System Auto' },
  { id: 'b2', filename: 'backup_1733413600.json', timestamp: '2025-12-05T12:00:00Z', size: '380 KB', status: 'success', createdBy: 'System Auto' },
  { id: 'b3', filename: 'backup_1733327200.json', timestamp: '2025-12-04T12:00:00Z', size: '375 KB', status: 'success', createdBy: 'Admin User' },
];
const mockCalendarEvents = [
  { id: 'e1', title: 'DTR Deadline', date: '2025-12-20', type: 'deadline', program: 'All' },
  { id: 'e2', title: 'Orientation', date: '2025-12-15', type: 'event', program: 'BSIT' },
  { id: 'e3', title: 'Christmas Break', date: '2025-12-25', type: 'holiday', program: 'All' },
];
const mockStudents = [
  { uid: 's1', name: 'Maria Santos', section: 'IT401', progress: 72, hours: 349, docs: '9/12', profilePhoto: 'https://picsum.photos/seed/maria/200/200' },
  { uid: 's2', name: 'Juan Dela Cruz', section: 'CS301', progress: 55, hours: 267, docs: '7/12', profilePhoto: 'https://picsum.photos/seed/juan/200/200' },
  { uid: 's3', name: 'Pedro Lim', section: 'IS201', progress: 38, hours: 185, docs: '5/12', profilePhoto: 'https://picsum.photos/seed/pedro/200/200' },
  { uid: 's4', name: 'Rosa Cruz', section: 'IT401', progress: 91, hours: 442, docs: '11/12', profilePhoto: 'https://picsum.photos/seed/rosa/200/200' },
];
const mockAuditLogs = [
  { id: 'al1', action: 'Document Uploaded', details: 'Maria Santos submitted a DTR', timestamp: '2025-12-10T09:30:00Z', userUid: 'Maria Santos' },
  { id: 'al2', action: 'Profile Updated', details: 'Juan Dela Cruz updated contact info', timestamp: '2025-12-09T14:00:00Z', userUid: 'Juan Dela Cruz' },
  { id: 'al3', action: 'Skills Evaluation', details: 'Maria Santos completed AI analysis', timestamp: '2025-12-08T11:20:00Z', userUid: 'Maria Santos' },
  { id: 'al4', action: 'Document Returned', details: 'Adviser returned Pedro\'s journal', timestamp: '2025-12-07T15:45:00Z', userUid: 'Adviser Ana' },
  { id: 'al5', action: 'New User Registered', details: 'Rosa Cruz joined the system', timestamp: '2025-12-06T10:00:00Z', userUid: 'System' },
];
const mockContents = [
  { id: 'c1', type: 'template', title: 'MOA Template 2025', description: 'Updated Memorandum of Agreement template for AY 2025-2026.', version: '3.1', program: 'All Programs', effectiveDate: '2025-06-01' },
  { id: 'c2', type: 'announcement', title: 'OJT Guidelines Update', description: 'Revised OJT guidelines including hybrid work arrangements and documentation.', version: '2.4', program: 'BSIT', effectiveDate: '2025-08-15' },
  { id: 'c3', type: 'template', title: 'DTR Template v2', description: 'New daily time record template with QR code verification support.', version: '2.0', program: 'All Programs', effectiveDate: '2025-09-01' },
  { id: 'c4', type: 'notice', title: 'Semester End Reminder', description: 'Reminder to submit all pending documents before semester end.', version: '1.0', program: 'All Programs', effectiveDate: '2025-11-30' },
];

// ===== NAVIGATION CONFIG =====
const navConfig = {
  student: [
    { tab: 'dashboard', label: 'Dashboard', icon: 'bar-chart' },
    { tab: 'profile', label: 'Profile', icon: 'user' },
    { tab: 'content', label: 'Documents', icon: 'file-text' },
    { tab: 'skills', label: 'Skills Evaluation', icon: 'brain' },
    { tab: 'notifications', label: 'Notifications', icon: 'bell' },
  ],
  adviser: [
    { tab: 'audit', label: 'Audit Tracking', icon: 'history' },
    { tab: 'progression', label: 'Progression Chart', icon: 'pie-chart' },
    { tab: 'analysis', label: 'Analysis Module', icon: 'trending' },
    { tab: 'notifications', label: 'Notifications', icon: 'bell' },
  ],
  admin: [
    { tab: 'users', label: 'User Management', icon: 'users' },
    { tab: 'admin-content', label: 'Content Management', icon: 'file-up' },
    { tab: 'database', label: 'Database', icon: 'database' },
    { tab: 'backup', label: 'Backup & Restore', icon: 'hard-drive' },
    { tab: 'calendar', label: 'Calendar', icon: 'calendar' },
    { tab: 'security', label: 'Security', icon: 'shield' },
  ],
};

// ===== ICONS =====
const icons = {
  'bar-chart': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"/></svg>`,
  'user': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0"/></svg>`,
  'file-text': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/></svg>`,
  'brain': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.091z"/></svg>`,
  'bell': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"/></svg>`,
  'history': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
  'pie-chart': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z"/><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z"/></svg>`,
  'trending': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"/></svg>`,
  'users': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"/></svg>`,
  'file-up': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12l-3-3m0 0l-3 3m3-3v6m-1.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/></svg>`,
  'database': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 5.625c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"/></svg>`,
  'hard-drive': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 003 3H15a3 3 0 003-3m-3.75 0V6.428m0 7.822V6.428m0 0a48.13 48.13 0 00-5.214 0m0 0L12 6l-5.214.428"/></svg>`,
  'calendar': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"/></svg>`,
  'shield': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"/></svg>`,
  'file-text-sm': `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/></svg>`,
  'chevron-right': `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5"/></svg>`,
};

function icon(name, size=18) {
  return icons[name]?.replace('xmlns', `width="${size}" height="${size}" xmlns`) || '';
}

// ===== HELPERS =====
function badge(status) {
  const map = { Approved: 'badge-approved', Pending: 'badge-pending', Returned: 'badge-returned', read: 'badge-read', unread: 'badge-unread', active: 'badge-approved', deactivated: 'badge-returned', success: 'badge-approved', fail: 'badge-returned' };
  const cls = map[status] || 'badge-read';
  return `<span class="badge ${cls}">${status}</span>`;
}
function fmtDate(ts) { return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
function fmtDateTime(ts) { return new Date(ts).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }); }

// ===== INIT =====
function loginAs(role) {
  state.role = role;
  const names = { student: 'Demo Student', adviser: 'Demo Adviser', admin: 'Demo Admin' };
  state.user = { name: names[role], email: `${role}@sti.edu.ph`, photo: `https://picsum.photos/seed/${role}/200/200` };
  state.profileData = { name: names[role], email: state.user.email, program: 'BSIT', section: role === 'admin' ? 'Admin' : 'IT401', contactNumber: '+63 912 345 6789', address: 'Marikina City, Metro Manila' };
  state.docs = [...mockDocs];
  state.logs = [...mockLogs];
  state.notifications = [...mockNotifications];
  state.backups = [...mockBackups];
  state.events = [...mockCalendarEvents];
  
  initFileStorage().then(() => loadUploadedFiles()).catch(console.error);

  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('app').style.display = 'flex';

  buildSidebar();
  const defaultTabs = { student: 'dashboard', adviser: 'audit', admin: 'users' };
  setTab(defaultTabs[role]);
}

function logout() {
  state.role = null;
  document.getElementById('app').style.display = 'none';
  document.getElementById('login-screen').style.display = 'flex';
}

function buildSidebar() {
  const nav = navConfig[state.role];
  const navEl = document.getElementById('sidebar-nav');
  navEl.innerHTML = nav.map(n => `
    <button class="nav-item" id="nav-${n.tab}" onclick="setTab('${n.tab}')">
      ${icon(n.icon)} <span>${n.label}</span>
    </button>
  `).join('');

  document.getElementById('sidebar-name').textContent = state.user.name;
  document.getElementById('sidebar-sub').textContent = state.profileData.program + ' — ' + state.profileData.section;
  document.getElementById('sidebar-avatar').src = state.user.photo;
}

function setTab(tab) {
  state.activeTab = tab;
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  const navEl = document.getElementById('nav-' + tab);
  if (navEl) navEl.classList.add('active');
  renderModule(tab);
}

function toggleSidebar() {
  state.sidebarOpen = !state.sidebarOpen;
  const sidebar = document.getElementById('sidebar');
  const menuIcon = document.getElementById('topbar-icon-menu');
  const xIcon = document.getElementById('topbar-icon-x');
  sidebar.classList.toggle('collapsed', !state.sidebarOpen);
  menuIcon.classList.toggle('hidden', state.sidebarOpen);
  xIcon.classList.toggle('hidden', !state.sidebarOpen);
}

function renderModule(tab) {
  const area = document.getElementById('content-area');
  const renderers = {
    dashboard: renderDashboard, profile: renderProfile, content: renderContent,
    skills: renderSkills, notifications: renderNotifications,
    audit: renderAudit, progression: renderProgression, analysis: renderAnalysis,
    users: renderUsers, 'admin-content': renderAdminContent, database: renderDatabase,
    backup: renderBackup, calendar: renderCalendar, security: renderSecurity,
  };
  if (renderers[tab]) {
    area.innerHTML = `<div class="module fade-in">${renderers[tab]()}</div>`;
    afterRender(tab);
  }
}

function afterRender(tab) {
  if (tab === 'dashboard') {
    const totalHours = state.docs.reduce((a, d) => a + (d.hoursRendered || 0), 0);
    const pct = Math.min((totalHours / 486) * 100, 100);
    const bar = document.getElementById('hours-bar');
    if (bar) setTimeout(() => { bar.style.width = pct + '%'; }, 100);
  }
  if (tab === 'skills') {
    Object.entries(state.skillRatings).forEach(([skill, rating]) => {
      const btn = document.querySelector(`[data-skill="${CSS.escape(skill)}"][data-rating="${rating}"]`);
      if (btn) btn.classList.add('active');
    });
    if (state.skillAnalysis) updateSkillResult();
  }
  if (tab === 'content') {
    setupUploadZone();
  }
}

// ===== DASHBOARD =====
function renderDashboard() {
  const totalHours = state.docs.reduce((a, d) => a + (d.hoursRendered || 0), 0);
  const pct = Math.min((totalHours / 486) * 100, 100);
  const approved = state.docs.filter(d => d.status === 'Approved').length;
  const pending = state.docs.filter(d => d.status === 'Pending').length;

  return `
    <div class="page-header">
      <h2>Welcome back, ${state.user.name.split(' ')[0]}! 👋</h2>
      <p>Here's your practicum progress overview.</p>
    </div>
    <div class="stat-grid">
      <div class="stat-card stat-card-blue card" style="border:none">
        <div class="stat-icon stat-icon-blue">${icon('history', 22)}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px">
          <div class="stat-label" style="margin-top:0;color:rgba(255,255,255,.8);font-size:12px">OJT Hours Rendered</div>
          <span style="font-size:11px;font-weight:700;background:rgba(255,255,255,.2);padding:3px 8px;border-radius:99px;color:rgba(255,255,255,.85)">Target: 486h</span>
        </div>
        <div class="stat-value">${totalHours} <span style="font-size:18px;font-weight:400;opacity:.7">/ 486</span></div>
        <div class="progress-bar-track" style="margin-top:16px">
          <div class="progress-bar-fill" id="hours-bar" style="width:0%"></div>
        </div>
        <div style="font-size:11px;margin-top:6px;opacity:.7">${pct.toFixed(1)}% Completed</div>
      </div>
      <div class="card">
        <div class="stat-icon stat-icon-emerald">${icon('file-text', 22)}</div>
        <div class="stat-label" style="color:var(--slate-500)">Approved Documents</div>
        <div class="stat-value" style="color:var(--slate-900)">${approved}</div>
        <div class="stat-sub" style="color:var(--slate-400)">Out of ${state.docs.length} total</div>
      </div>
      <div class="card">
        <div class="stat-icon stat-icon-amber">${icon('bell', 22)}</div>
        <div class="stat-label" style="color:var(--slate-500)">Pending Review</div>
        <div class="stat-value" style="color:var(--slate-900)">${pending}</div>
        <div class="stat-sub" style="color:var(--slate-400)">Awaiting adviser feedback</div>
      </div>
    </div>
    <div class="two-col">
      <div class="card list-card">
        <div class="list-card-header">
          <h4>Recent Activity</h4>
          ${icon('history', 18)}
        </div>
        <div class="list-scroll">
          ${state.logs.length === 0 ? `<div class="empty-state">${icon('history', 40)}<p>No activity logs yet</p></div>` :
          state.logs.map(l => `
            <div class="log-item">
              <div class="log-dot"></div>
              <div>
                <div class="log-action">${l.action}</div>
                <div class="log-details">${l.details}</div>
                <div class="log-time">${fmtDateTime(l.timestamp)}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="card list-card">
        <div class="list-card-header">
          <h4>Document Status</h4>
          ${icon('file-text', 18)}
        </div>
        <div class="list-scroll">
          ${state.docs.length === 0 ? `<div class="empty-state">${icon('file-text', 40)}<p>No documents submitted</p></div>` :
          state.docs.map(d => `
            <div class="doc-item">
              <div style="display:flex;align-items:center;gap:12px">
                <div class="doc-item-icon">${icon('file-text-sm')}</div>
                <div class="doc-item-info">
                  <div class="doc-item-type">${d.type}</div>
                  <div class="doc-item-date">${fmtDate(d.dateSubmitted)}</div>
                </div>
              </div>
              ${badge(d.status)}
            </div>
          `).join('')}
        </div>
      </div>
    </div>`;
}

// ===== PROFILE =====
function renderProfile() {
  const p = state.profileData;
  const editing = state.editingProfile;
  return `
    <div style="max-width:900px;margin:0 auto">
      <div class="page-header" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:28px">
        <div><h2>User Profile</h2><p>Manage your personal and academic information.</p></div>
        <button class="btn ${editing ? 'btn-primary' : 'btn-secondary'}" onclick="toggleEditProfile()">
          ${editing ? icon('file-text-sm') + ' Save Changes' : icon('user') + ' Edit Profile'}
        </button>
      </div>
      <div class="profile-grid">
        <div class="card" style="display:flex;flex-direction:column;align-items:center;text-align:center">
          <div class="profile-photo-wrap">
            <img class="profile-photo" src="${state.user.photo}" alt="Profile" />
          </div>
          <h3 style="margin-top:16px;font-size:19px;font-weight:800;color:var(--slate-900)">${p.name}</h3>
          <p style="font-size:13px;color:var(--slate-500);margin-top:2px">${p.program} Student</p>
          <div style="width:100%;margin-top:20px;padding-top:20px;border-top:1.5px solid var(--slate-100)">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;margin-bottom:10px">
              <span style="color:var(--slate-400)">Section</span>
              <span style="font-weight:700;color:var(--slate-700)">${p.section}</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:13px">
              <span style="color:var(--slate-400)">Email</span>
              <span style="font-weight:700;color:var(--slate-700);font-size:12px">${p.email}</span>
            </div>
          </div>
        </div>
        <div class="card">
          <div class="section-divider">Personal Details</div>
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label">Full Name</label>
              <input class="form-input" id="prof-name" value="${p.name}" ${editing ? '' : 'disabled'} />
            </div>
            <div class="form-group">
              <label class="form-label">Contact Number</label>
              <input class="form-input" id="prof-contact" value="${p.contactNumber || ''}" placeholder="+63 912 345 6789" ${editing ? '' : 'disabled'} />
            </div>
            <div class="form-group full">
              <label class="form-label">Address</label>
              <textarea class="form-textarea" id="prof-address" rows="3" ${editing ? '' : 'disabled'}>${p.address || ''}</textarea>
            </div>
          </div>
          <div class="section-divider">Academic Info</div>
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label">Program</label>
              <select class="form-select" id="prof-program" ${editing ? '' : 'disabled'}>
                <option value="BSIT" ${p.program === 'BSIT' ? 'selected' : ''}>BS Information Technology</option>
                <option value="BSCS" ${p.program === 'BSCS' ? 'selected' : ''}>BS Computer Science</option>
                <option value="BSIS" ${p.program === 'BSIS' ? 'selected' : ''}>BS Information Systems</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Section</label>
              <input class="form-input" id="prof-section" value="${p.section}" ${editing ? '' : 'disabled'} />
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

function toggleEditProfile() {
  if (state.editingProfile) {
    state.profileData = {
      ...state.profileData,
      name: document.getElementById('prof-name').value,
      contactNumber: document.getElementById('prof-contact').value,
      address: document.getElementById('prof-address').value,
      program: document.getElementById('prof-program').value,
      section: document.getElementById('prof-section').value,
    };
    state.user.name = state.profileData.name;
    document.getElementById('sidebar-name').textContent = state.user.name;
    state.editingProfile = false;
    state.logs.unshift({ id: 'new-log', action: 'Profile Updated', details: 'Profile information was updated', timestamp: new Date().toISOString(), authorUid: 'me', userUid: 'me' });
  } else {
    state.editingProfile = true;
  }
  renderModule('profile');
}

// ===== DOCUMENTS =====
function renderContent() {
  return `
    <div class="page-header" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
      <div><h2>Content Management</h2><p>Submit documents and track your practicum records.</p></div>
      <button class="btn btn-primary" onclick="openSubmitModal()">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>
        New Submission
      </button>
    </div>
    
    <div class="upload-section">
      <div class="upload-dropzone" id="upload-dropzone" onclick="document.getElementById('file-input').click()">
        <div class="upload-dropzone-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"/></svg>
        </div>
        <h4>Drag & drop files here</h4>
        <p>or click to browse</p>
        <small>Supported: PDF, DOCX, JPG, PNG (Max 10MB)</small>
      </div>
      <input type="file" id="file-input" class="file-input" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.gif" />
    </div>
    
    <div class="files-section">
      <div class="files-header">
        <h4>My Files</h4>
        <span style="font-size:13px;color:var(--slate-500)">${state.uploadedFiles.length} file(s)</span>
      </div>
      <div class="files-grid" id="files-grid">${renderMyFiles()}</div>
    </div>
    
    <div style="margin-top:32px">
      <h4 style="font-size:18px;font-weight:800;color:var(--slate-900);margin-bottom:16px">My Documents</h4>
      <div class="filter-bar">
        <div class="search-wrap">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"/></svg>
          <input class="search-input" placeholder="Search documents..." oninput="filterDocs(this.value)" />
        </div>
        <div class="filter-sep"></div>
        <select class="filter-select" onchange="filterDocs()">
          <option value="All">All Types</option>
          <option value="Resume">Resume</option><option value="MOA">MOA</option><option value="Letter">Letter</option><option value="DTR">DTR</option><option value="Journal">Journal</option>
        </select>
      </div>
      <div class="docs-grid" id="docs-grid">${renderDocCards(state.docs)}</div>
    </div>`;
}

function renderDocCards(docs) {
  if (docs.length === 0) return `<div class="empty-state" style="grid-column:1/-1">${icon('file-text', 48)}<p>No documents found</p></div>`;
  return docs.map(d => `
    <div class="doc-card">
      <div class="doc-card-top"><div class="doc-card-icon">${icon('file-text-sm')}</div>${badge(d.status)}</div>
      <h4>${d.type}</h4><p>${d.content}</p>
      <div class="doc-card-actions">
        <button class="doc-action-btn view-btn" onclick='openPDFViewer(${JSON.stringify(d).replace(/'/g, "&#39;")})'>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          View
        </button>
        <button class="doc-action-btn export-btn" onclick='generateDocxFromDoc(${JSON.stringify(d).replace(/'/g, "&#39;")})'>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"/></svg>
          Export
        </button>
      </div>
      <div class="doc-card-foot"><span class="doc-card-date">${fmtDate(d.dateSubmitted)}</span>${icon('chevron-right')}</div>
    </div>`).join('');
}

function filterDocs(search) {
  const grid = document.getElementById('docs-grid');
  if (!grid) return;
  grid.innerHTML = renderDocCards(state.docs);
}

function openSubmitModal() {
  const html = `
    <div class="modal-header"><h3>New Document Submission</h3><button class="modal-close" onclick="closeModal()"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg></button></div>
    <div class="modal-body">
      <p style="font-size:14px;color:var(--slate-600);margin-bottom:16px">Choose how you want to create your document:</p>
      
      <div class="template-selector">
        <div class="template-option" onclick="selectTemplateOption(this, 'Resume')">
          <div class="template-option-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"/></svg>
          </div>
          <h5>Resume</h5>
        </div>
        <div class="template-option" onclick="selectTemplateOption(this, 'MOA')">
          <div class="template-option-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/></svg>
          </div>
          <h5>MOA</h5>
        </div>
        <div class="template-option" onclick="selectTemplateOption(this, 'Letter')">
          <div class="template-option-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/></svg>
          </div>
          <h5>Letter</h5>
        </div>
        <div class="template-option" onclick="selectTemplateOption(this, 'DTR')">
          <div class="template-option-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          </div>
          <h5>DTR</h5>
        </div>
        <div class="template-option" onclick="selectTemplateOption(this, 'Journal')">
          <div class="template-option-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"/></svg>
          </div>
          <h5>Journal</h5>
        </div>
      </div>
      
      <div class="form-grid" style="margin-bottom:18px;margin-top:20px">
        <div class="form-group"><label class="form-label">Document Type</label><select class="form-select" id="doc-type"><option>Resume</option><option>MOA</option><option>Letter</option><option>DTR</option><option>Journal</option></select></div>
        <div class="form-group"><label class="form-label">Input Method</label><button id="mic-btn" onclick="toggleMic()" style="width:100%;padding:12px;border-radius:12px;background:var(--slate-100);color:var(--slate-600);font-weight:700;font-size:13px;display:flex;align-items:center;justify-content:center;gap:8px;border:none;cursor:pointer;transition:all .2s"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"/></svg> Speech-to-Text</button></div>
      </div>
      <div class="form-group"><label class="form-label">Content</label><textarea class="form-textarea" id="doc-content" rows="8" placeholder="Start speaking or type your content here..."></textarea></div>
    </div>
    <div class="modal-footer"><button class="btn btn-secondary" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="submitDoc()">Submit Document</button></div>`;
  showModal(html);
}

let selectedTemplateType = null;
function selectTemplateOption(el, type) {
  document.querySelectorAll('.template-option').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
  selectedTemplateType = type;
  document.getElementById('doc-type').value = type;
  openTemplateModal(type);
}

let micRecognition = null;
let isMicOn = false;
function toggleMic() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { alert('Speech recognition not supported in this browser.'); return; }
  if (isMicOn) {
    micRecognition.stop(); isMicOn = false;
    const btn = document.getElementById('mic-btn');
    if (btn) { btn.style.background = 'var(--slate-100)'; btn.style.color = 'var(--slate-600)'; }
  } else {
    micRecognition = new SR();
    micRecognition.continuous = true; micRecognition.interimResults = true; micRecognition.lang = 'en-US';
    micRecognition.onstart = () => { isMicOn = true; const btn = document.getElementById('mic-btn'); if (btn) { btn.style.background = 'var(--rose)'; btn.style.color = 'white'; } };
    micRecognition.onend = () => { isMicOn = false; };
    micRecognition.onresult = (e) => { for (let i = e.resultIndex; i < e.results.length; i++) { if (e.results[i].isFinal) { const ta = document.getElementById('doc-content'); if (ta) ta.value += e.results[i][0].transcript + ' '; } } };
    micRecognition.start();
  }
}

function submitDoc() {
  const type = document.getElementById('doc-type').value;
  const content = document.getElementById('doc-content').value.trim();
  if (!content) return;
  const newDoc = { id: 'new-' + Date.now(), type, status: 'Pending', dateSubmitted: new Date().toISOString(), content, hoursRendered: type === 'DTR' ? 8 : 0 };
  state.docs.unshift(newDoc);
  state.logs.unshift({ id: 'log-' + Date.now(), action: 'Document Uploaded', details: `Submitted a new ${type}`, timestamp: new Date().toISOString() });
  closeModal();
  renderModule('content');
}

// ===== SKILLS =====
const skills = ["Web Development (React/Next.js)","Backend Development (Node.js/Express)","Database Management (SQL/NoSQL)","UI/UX Design (Figma)","Mobile App Development","Cloud Computing (AWS/Firebase)","Cybersecurity Fundamentals","Project Management"];

function renderSkills() {
  return `
    <div class="page-header"><h2>Skills Self-Evaluation</h2><p>Rate your skills and let AI analyze your career path.</p></div>
    <div class="skills-layout">
      <div class="card"><h4 class="section-divider" style="margin-top:0">Skill Ratings</h4><div id="skills-list">${skills.map(s => `<div class="skill-row"><div class="skill-name">${s}</div><div class="skill-btns">${['Beginner','Intermediate','Advanced'].map(r => `<button class="skill-btn ${state.skillRatings[s] === r ? 'active' : ''}" data-skill="${s}" data-rating="${r}" onclick="rateSkill('${s.replace(/'/g,"\\'").replace(/\(/g,'\\(').replace(/\)/g,'\\)')}','${r}')">${r}</button>`).join('')}</div></div>`).join('')}</div><button class="btn btn-primary" style="width:100%;margin-top:8px;justify-content:center" id="analyze-btn" onclick="analyzeSkills()" ${Object.keys(state.skillRatings).length === 0 ? 'disabled' : ''}>${icon('brain')} Analyze with AI</button></div>
      <div><div class="ai-card" id="ai-card"><div class="ai-card-title">${icon('brain')} AI Career Analysis</div><div id="ai-analysis-content">${state.skillAnalysis ? `<div class="ai-analysis">"${state.skillAnalysis}"</div>` : `<div class="ai-placeholder"><svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" style="opacity:.2;margin-bottom:10px"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.091z"/></svg> Complete your ratings and click analyze to see your AI-powered career path.</div>`}</div></div><div class="card"><h4 style="font-size:16px;font-weight:800;color:var(--slate-900);margin-bottom:14px">Best-Fit Job Roles</h4><div id="job-matches">${state.jobMatches.length > 0 ? state.jobMatches.map((j,i) => `<div class="job-match"><div class="job-num">${i+1}</div><div class="job-title">${j}</div></div>`).join('') : `<p style="font-size:13px;color:var(--slate-400);font-style:italic">No matches yet...</p>`}</div></div></div>
    </div>`;
}

function rateSkill(skill, rating) {
  state.skillRatings[skill] = rating;
  document.querySelectorAll(`[data-skill="${skill}"]`).forEach(btn => btn.classList.toggle('active', btn.dataset.rating === rating));
  const analyzeBtn = document.getElementById('analyze-btn');
  if (analyzeBtn) analyzeBtn.disabled = false;
}

async function analyzeSkills() {
  if (state.isAnalyzing || Object.keys(state.skillRatings).length === 0) return;
  state.isAnalyzing = true;
  const btn = document.getElementById('analyze-btn');
  if (btn) { btn.disabled = true; btn.innerHTML = '<div class="spinner"></div> AI is Analyzing...'; }
  const aiContent = document.getElementById('ai-analysis-content');
  if (aiContent) aiContent.innerHTML = '<div class="ai-placeholder"><div class="spinner" style="border-top-color:#60A5FA;border-color:rgba(255,255,255,.2);margin-bottom:12px"></div>Analyzing your skill profile...</div>';

  setTimeout(() => {
    state.skillAnalysis = 'Based on your ratings, you show strong aptitude in development and design. You have a well-rounded skill set that positions you well for multiple roles in the tech industry.';
    state.jobMatches = ['Full-Stack Developer', 'UI/UX Engineer', 'Software Engineer'];
    state.isAnalyzing = false;
    updateSkillResult();
    if (btn) { btn.disabled = false; btn.innerHTML = `${icon('brain')} Re-Analyze`; }
  }, 2000);
}

function updateSkillResult() {
  const aiContent = document.getElementById('ai-analysis-content');
  if (aiContent) aiContent.innerHTML = `<div class="ai-analysis">"${state.skillAnalysis}"</div>`;
  const jm = document.getElementById('job-matches');
  if (jm) jm.innerHTML = state.jobMatches.map((j,i) => `<div class="job-match"><div class="job-num">${i+1}</div><div class="job-title">${j}</div></div>`).join('');
}

// ===== NOTIFICATIONS =====
function renderNotifications() {
  const unread = state.notifications.filter(n => n.status === 'unread').length;
  return `
    <div class="page-header" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px"><div><h2>Notifications</h2><p>Stay updated with your practicum status and announcements.</p></div><div style="display:flex;align-items:center;gap:6px;font-size:13px;color:var(--slate-400);font-weight:600">${icon('bell', 16)} ${unread} Unread</div></div>
    <div class="card" style="padding:0;overflow:hidden">${state.notifications.length === 0 ? `<div class="empty-state" style="padding:60px">${icon('bell',48)}<p>No notifications yet</p></div>` : state.notifications.map(n => `<div class="notif-item ${n.status === 'unread' ? 'unread' : ''}" onclick="markRead('${n.id}')"><div class="notif-icon ${n.type === 'status_update' ? 'notif-icon-green' : n.type === 'deadline' ? 'notif-icon-red' : 'notif-icon-blue'}">${n.type === 'status_update' ? `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>` : n.type === 'deadline' ? `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"/></svg>` : icon('bell', 22)}</div><div style="flex:1;min-width:0"><div class="notif-meta"><div class="notif-title">${n.title}</div><div class="notif-date">${fmtDate(n.timestamp)}</div></div><div class="notif-msg">${n.message}</div><div class="notif-tags">${badge(n.status)}<span class="tag">${n.type.replace('_',' ')}</span></div></div></div>`).join('')}</div>`;
}

function markRead(id) {
  const n = state.notifications.find(x => x.id === id);
  if (n) { n.status = 'read'; renderModule('notifications'); }
}

// ===== ADVISER MODULES =====
function renderAudit() {
  return `
    <div class="page-header"><h2>Audit Tracking</h2><p>Monitor student activities and document lifecycles.</p></div>
    <div class="card" style="padding:0;overflow:hidden">${mockAuditLogs.map(l => `<div class="audit-item"><div class="audit-icon">${icon('history', 22)}</div><div style="flex:1"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px"><span style="font-weight:800;color:var(--slate-900);font-size:14px">${l.action}</span><span style="font-size:10px;font-weight:700;color:var(--slate-400);text-transform:uppercase;letter-spacing:.5px">${fmtDateTime(l.timestamp)}</span></div><div style="font-size:13px;color:var(--slate-500)">${l.details}</div><div style="margin-top:6px"><span style="font-size:11px;font-weight:700;background:var(--blue-light);color:var(--blue);padding:2px 8px;border-radius:5px">User: ${l.userUid}</span></div></div></div>`).join('')}</div>`;
}

function renderProgression() {
  return `
    <div class="page-header"><h2>Progression Chart</h2><p>Track OJT progress across all assigned students.</p></div>
    <div class="student-grid">
      ${mockStudents.map(s => `
        <div class="student-card">
          <div class="student-card-top">
            <div class="student-avatar"><img src="${s.profilePhoto}" style="width:100%;height:100%;object-fit:cover;border-radius:50%" /></div>
            <div>
              <div style="font-weight:800;color:var(--slate-900);font-size:14px">${s.name}</div>
              <div style="font-size:12px;color:var(--slate-500)">${s.section}</div>
            </div>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;margin-bottom:6px">
              <span style="color:var(--slate-500);text-transform:uppercase;letter-spacing:.5px">OJT Progress</span>
              <span style="color:var(--blue)">${s.progress}%</span>
            </div>
            <div class="progress-bar-track-slate">
              <div class="progress-bar-fill-blue" style="width:${s.progress}%"></div>
            </div>
          </div>
          <div class="mini-stat-grid">
            <div class="mini-stat">
              <div class="mini-stat-val">${s.hours}</div>
              <div class="mini-stat-lbl">Hours</div>
            </div>
            <div class="mini-stat">
              <div class="mini-stat-val">${s.docs}</div>
              <div class="mini-stat-lbl">Docs</div>
            </div>
          </div>
        </div>
      `).join('')}
    </div>`;
}

function renderAnalysis() {
  return `
    <div class="page-header"><h2>Analysis Module</h2><p>Advanced analytics and AI-driven insights for student performance.</p></div>
    <div class="two-col">
      <div class="card">
        <h4 style="font-size:16px;font-weight:800;color:var(--slate-900);display:flex;align-items:center;gap:8px;margin-bottom:20px">
          <span style="color:var(--blue)">${icon('trending', 18)}</span> Skill Trends
        </h4>
        <div class="chart-placeholder">
          ${icon('bar-chart', 40)}
          <p style="font-size:13px">Skill distribution chart will appear here.</p>
        </div>
      </div>
      <div class="card">
        <h4 style="font-size:16px;font-weight:800;color:var(--slate-900);display:flex;align-items:center;gap:8px;margin-bottom:20px">
          <span style="color:var(--blue)">${icon('brain', 18)}</span> AI Performance Insights
        </h4>
        ${[{title:'Top Performing Program',value:'BSIT',trend:'+12%'},{title:'Average Completion Rate',value:'78%',trend:'+5%'},{title:'Critical Skill Gap',value:'Cloud Computing',trend:'Action Needed'}].map(ins => `
          <div class="insight-row">
            <div>
              <div class="insight-lbl">${ins.title}</div>
              <div class="insight-val">${ins.value}</div>
            </div>
            <div class="insight-trend ${ins.trend.includes('+') ? 'trend-up' : 'trend-down'}">${ins.trend}</div>
          </div>
        `).join('')}
      </div>
    </div>`;
}

// ===== ADMIN MODULES =====
function renderUsers() {
  return `
    <div class="page-header" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px">
      <div><h2>User Management</h2><p>Manage all registered students, advisers, and admins.</p></div>
      <button class="btn btn-primary" onclick="openAddUserModal()">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 0110.374 21c-2.331 0-4.512-.645-6.374-1.766z"/></svg>
        Add New User
      </button>
    </div>
    <div class="table-wrap" id="users-table">
      ${renderUsersTable(mockUsers)}
    </div>`;
}

function renderUsersTable(users) {
  return `
    <table>
      <thead><tr>
        <th>User</th><th>Role</th><th>Program/Section</th><th>Status</th><th style="text-align:right">Actions</th>
      </tr></thead>
      <tbody>
        ${users.map(u => `
          <tr>
            <td>
              <div style="display:flex;align-items:center;gap:12px">
                <div style="width:38px;height:38px;border-radius:50%;overflow:hidden;background:var(--slate-100);flex-shrink:0">
                  ${u.profilePhoto ? `<img src="${u.profilePhoto}" style="width:100%;height:100%;object-fit:cover" />` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:var(--slate-400)">${icon('user',18)}</div>`}
                </div>
                <div>
                  <div style="font-weight:700;color:var(--slate-900)">${u.name}</div>
                  <div style="font-size:12px;color:var(--slate-500)">${u.email}</div>
                </div>
              </div>
            </td>
            <td><span class="role-badge role-${u.role}">${u.role}</span></td>
            <td style="font-size:13px;color:var(--slate-600)">${u.program} — ${u.section}</td>
            <td>${badge(u.status)}</td>
            <td>
              <div style="display:flex;align-items:center;justify-content:flex-end;gap:4px">
                <button class="action-btn edit" title="Edit">${icon('file-text', 16)}</button>
                <button class="action-btn deactivate" title="${u.status === 'deactivated' ? 'Activate' : 'Deactivate'}" onclick="toggleUserStatus('${u.uid}')">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="${u.status === 'deactivated' ? 'M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 0110.374 21c-2.331 0-4.512-.645-6.374-1.766z' : 'M22 10.5h-6m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 0110.374 21c-2.331 0-4.512-.645-6.374-1.766z'}"/></svg>
                </button>
                <button class="action-btn delete" title="Delete" onclick="deleteUser('${u.uid}')">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"/></svg>
                </button>
              </div>
            </td>
          </tr>`).join('')}
      </tbody>
    </table>`;
}

function filterUsers(val) {
  const tbl = document.getElementById('users-table');
  if (!tbl) return;
  const filtered = mockUsers.filter(u => u.name.toLowerCase().includes(val.toLowerCase()) || u.email.toLowerCase().includes(val.toLowerCase()));
  tbl.innerHTML = renderUsersTable(filtered);
}
function toggleUserStatus(uid) {
  const u = mockUsers.find(x => x.uid === uid);
  if (u) { u.status = u.status === 'active' ? 'deactivated' : 'active'; renderModule('users'); }
}
function deleteUser(uid) {
  if (confirm('Permanently delete this user?')) {
    const idx = mockUsers.findIndex(x => x.uid === uid);
    if (idx > -1) { mockUsers.splice(idx, 1); renderModule('users'); }
  }
}
function openAddUserModal() {
  showModal(`
    <div class="modal-header"><h3>Add New User</h3><button class="modal-close" onclick="closeModal()"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg></button></div>
    <div class="modal-body">
      <div class="form-grid">
        <div class="form-group"><label class="form-label">Full Name</label><input class="form-input" id="nu-name" placeholder="Juan Dela Cruz" /></div>
        <div class="form-group"><label class="form-label">Email</label><input class="form-input" id="nu-email" placeholder="juan@sti.edu.ph" /></div>
        <div class="form-group"><label class="form-label">Role</label><select class="form-select" id="nu-role"><option>student</option><option>adviser</option><option>admin</option></select></div>
        <div class="form-group"><label class="form-label">Program</label><select class="form-select" id="nu-program"><option>BSIT</option><option>BSCS</option><option>BSIS</option></select></div>
        <div class="form-group"><label class="form-label">Section</label><input class="form-input" id="nu-section" placeholder="IT401" /></div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="addUser()">Add User</button>
    </div>`);
}
function addUser() {
  const nu = { uid: 'u-'+Date.now(), name: document.getElementById('nu-name').value||'New User', email: document.getElementById('nu-email').value||'new@sti.edu.ph', role: document.getElementById('nu-role').value, program: document.getElementById('nu-program').value, section: document.getElementById('nu-section').value||'IT401', status: 'active', profilePhoto: '' };
  mockUsers.push(nu); closeModal(); renderModule('users');
}

function renderAdminContent() {
  return `
    <div class="page-header" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px">
      <div><h2>Content Management</h2><p>Manage document templates, announcements, and notices.</p></div>
      <button class="btn btn-primary"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg> Create Content</button>
    </div>
    <div class="content-grid">
      ${mockContents.map(c => `
        <div class="content-card">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:16px">
            <div style="padding:12px;border-radius:14px;${c.type==='template'?'background:var(--blue-light);color:var(--blue)':c.type==='announcement'?'background:var(--amber-light);color:var(--amber)':'background:var(--slate-100);color:var(--slate-500)'}">
              ${c.type==='template'?icon('file-up',22):icon('bell',22)}
            </div>
            <span style="font-size:10px;font-weight:700;color:var(--slate-400);text-transform:uppercase;letter-spacing:.5px">v${c.version}</span>
          </div>
          <h4 style="font-weight:800;color:var(--slate-900);margin-bottom:6px">${c.title}</h4>
          <p style="font-size:13px;color:var(--slate-500);line-height:1.55;margin-bottom:16px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${c.description}</p>
          <div style="display:flex;justify-content:space-between;padding-top:14px;border-top:1px solid var(--slate-50)">
            <span style="font-size:11px;font-weight:700;color:var(--slate-400);text-transform:uppercase;letter-spacing:.5px">${c.program}</span>
            <span style="font-size:11px;font-weight:700;color:var(--slate-400)">${fmtDate(c.effectiveDate)}</span>
          </div>
        </div>`).join('')}
    </div>`;
}

function renderDatabase() {
  return `
    <div class="page-header"><h2>Database Management</h2><p>Monitor system health and manage data lifecycle.</p></div>
    <div class="stat-grid" style="margin-bottom:28px">
      ${[{icon:'users',label:'Total Users',val:mockUsers.length,bg:'var(--blue-light)',c:'var(--blue)'},
         {icon:'file-text-sm',label:'Total Documents',val:mockDocs.length,bg:'var(--emerald-light)',c:'var(--emerald)'},
         {icon:'history',label:'Audit Logs',val:mockAuditLogs.length,bg:'var(--purple-light)',c:'var(--purple)'}].map(s => `
        <div class="card">
          <div class="db-stat">
            <div class="db-icon" style="background:${s.bg};color:${s.c}">${icon(s.icon, 28)}</div>
            <div>
              <div style="font-size:28px;font-weight:800;color:var(--slate-900);font-family:var(--font-display)">${s.val}</div>
              <div style="font-size:13px;color:var(--slate-500)">${s.label}</div>
            </div>
          </div>
        </div>`).join('')}
    </div>
    <div class="card">
      <h4 class="section-divider" style="margin-top:0">System Actions</h4>
      <div class="form-grid">
        ${[{label:'Clean Up Temporary Files',desc:'Remove unused document drafts and cache.',icon:'history',color:'blue'},
           {label:'Archive Old Data',desc:'Move data from previous semesters to archive.',icon:'database',color:'rose'}].map(a => `
          <div class="action-row">
            <div style="display:flex;align-items:center;gap:14px">
              <div style="padding:12px;border-radius:12px;background:var(--slate-100);color:var(--slate-500);transition:all .2s">${icon(a.icon, 20)}</div>
              <div>
                <div style="font-weight:700;color:var(--slate-900)">${a.label}</div>
                <div style="font-size:12px;color:var(--slate-500);margin-top:2px">${a.desc}</div>
              </div>
            </div>
            ${icon('chevron-right')}
          </div>`).join('')}
      </div>
    </div>`;
}

function renderBackup() {
  return `
    <div class="page-header" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px">
      <div><h2>Backup & Restoration</h2><p>Securely backup system data and restore from previous points.</p></div>
      <button class="btn btn-primary" onclick="runBackup()">${icon('hard-drive')} Run Manual Backup</button>
    </div>
    <div class="two-col">
      <div class="card" style="padding:0;overflow:hidden">
        <div style="padding:16px 20px;background:var(--slate-50);border-bottom:1px solid var(--slate-100)"><h4 style="font-weight:800;color:var(--slate-900)">Backup History</h4></div>
        <div id="backup-list">
          ${renderBackupList()}
        </div>
      </div>
      <div class="card">
        <h4 style="font-size:16px;font-weight:800;color:var(--slate-900);margin-bottom:18px">Backup Settings</h4>
        <div style="padding:14px 16px;border-radius:12px;background:var(--slate-50);border:1px solid var(--slate-100);display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
          <span style="font-size:13.5px;font-weight:700;color:var(--slate-700)">Auto-Backup</span>
          <div class="toggle-pill on"><div class="toggle-thumb"></div></div>
        </div>
        <div class="form-group" style="margin-bottom:14px"><label class="form-label">Frequency</label>
          <select class="form-select"><option>Every 24 Hours</option><option>Every 12 Hours</option><option>Weekly</option></select>
        </div>
        <div class="form-group"><label class="form-label">Retention Period</label>
          <select class="form-select"><option>30 Days</option><option>60 Days</option><option>90 Days</option></select>
        </div>
      </div>
    </div>`;
}
function renderBackupList() {
  return state.backups.map(b => `
    <div class="backup-row">
      <div style="display:flex;align-items:center;gap:14px">
        <div style="padding:8px;background:var(--blue-light);color:var(--blue);border-radius:var(--radius-sm)">${icon('database',20)}</div>
        <div>
          <div style="font-weight:700;color:var(--slate-900);font-size:14px">${fmtDateTime(b.timestamp)}</div>
          <div style="font-size:12px;color:var(--slate-500)">Size: ${b.size} • ${b.createdBy}</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:10px">
        ${badge(b.status)}
        <button style="padding:6px;color:var(--slate-400);border-radius:var(--radius-sm);transition:var(--transition);background:none;border:none;cursor:pointer">${icon('history',16)}</button>
      </div>
    </div>`).join('');
}
function runBackup() {
  state.backups.unshift({ id: 'b-'+Date.now(), filename: `backup_${Date.now()}.json`, timestamp: new Date().toISOString(), size: Math.floor(Math.random()*200+300)+' KB', status: 'success', createdBy: 'Admin User' });
  const list = document.getElementById('backup-list');
  if (list) list.innerHTML = renderBackupList();
}

function renderCalendar() {
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const cells = Array.from({length:31}).map((_,i) => {
    const dayNum = i+1;
    const dayEvents = state.events.filter(e => new Date(e.date).getDate() === dayNum);
    return `<div class="cal-cell">
      <span class="cal-num">${dayNum}</span>
      ${dayEvents.map(e => `<div class="cal-event cal-event-${e.type}">${e.title}</div>`).join('')}
    </div>`;
  }).join('');

  return `
    <div class="page-header" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px">
      <div><h2>Calendar Management</h2><p>Schedule academic events, deadlines, and practicum milestones.</p></div>
      <button class="btn btn-primary" onclick="openAddEventModal()">${icon('calendar')} Add Event</button>
    </div>
    <div class="two-col" style="align-items:start">
      <div class="card" style="padding:0;overflow:hidden">
        <div style="padding:18px 24px;background:var(--slate-900);color:white;display:flex;align-items:center;justify-content:space-between">
          <h4 style="font-size:20px;font-weight:800">March 2026</h4>
          <div style="display:flex;gap:6px">
            <button style="padding:7px;border-radius:var(--radius-sm);background:rgba(255,255,255,.1);color:white;border:none;cursor:pointer;display:flex">${icon('chevron-right', 16)}</button>
          </div>
        </div>
        <div class="calendar-grid">${days.map(d => `<div class="cal-day-name">${d}</div>`).join('')}</div>
        <div class="calendar-grid">${cells}</div>
      </div>
      <div class="card">
        <h4 style="font-size:16px;font-weight:800;color:var(--slate-900);margin-bottom:16px">Upcoming Events</h4>
        <div id="event-list">
          ${renderEventList()}
        </div>
      </div>
    </div>`;
}
function renderEventList() {
  return state.events.map(e => {
    const d = new Date(e.date);
    return `<div class="upcoming-event">
      <div class="event-date-box ${e.type}">
        <span class="event-month">${d.toLocaleString('default',{month:'short'})}</span>
        <span class="event-day">${d.getDate()}</span>
      </div>
      <div>
        <div style="font-weight:700;color:var(--slate-900);font-size:14px">${e.title}</div>
        <div style="font-size:10px;font-weight:700;color:var(--slate-400);text-transform:uppercase;letter-spacing:.5px">${e.type}</div>
      </div>
    </div>`;
  }).join('');
}
function openAddEventModal() {
  showModal(`
    <div class="modal-header"><h3>Add Calendar Event</h3><button class="modal-close" onclick="closeModal()"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg></button></div>
    <div class="modal-body">
      <div class="form-grid">
        <div class="form-group"><label class="form-label">Event Title</label><input class="form-input" id="ev-title" placeholder="DTR Deadline" /></div>
        <div class="form-group"><label class="form-label">Date</label><input class="form-input" id="ev-date" type="date" value="2026-03-25" /></div>
        <div class="form-group"><label class="form-label">Type</label><select class="form-select" id="ev-type"><option>event</option><option>deadline</option><option>holiday</option></select></div>
        <div class="form-group"><label class="form-label">Program</label><select class="form-select" id="ev-program"><option>All</option><option>BSIT</option><option>BSCS</option></select></div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="addEvent()">Add Event</button>
    </div>`);
}
function addEvent() {
  const ev = { id: 'e-'+Date.now(), title: document.getElementById('ev-title').value||'New Event', date: document.getElementById('ev-date').value, type: document.getElementById('ev-type').value, program: document.getElementById('ev-program').value };
  state.events.push(ev); closeModal(); renderModule('calendar');
}

function renderSecurity() {
  const policies = [
    { label:'Two-Factor Authentication', desc:'Require 2FA for all admin and adviser accounts.', on:true },
    { label:'Session Timeout', desc:'Automatically log out users after 30 minutes of inactivity.', on:true },
    { label:'Password Complexity', desc:'Enforce strong password requirements for all users.', on:true },
    { label:'IP Whitelisting', desc:'Restrict admin access to specific IP ranges.', on:false },
  ];
  const logs = [
    { user:'Admin User', action:'Login Success', ip:'192.168.1.1', time:'2 mins ago', ok:true },
    { user:'Unknown', action:'Failed Login Attempt', ip:'45.12.33.1', time:'15 mins ago', ok:false },
    { user:'Adviser Jane', action:'Document Approved', ip:'192.168.1.45', time:'1 hour ago', ok:true },
    { user:'Student Mark', action:'Profile Updated', ip:'10.0.0.12', time:'3 hours ago', ok:true },
  ];
  return `
    <div class="page-header"><h2>Security Module</h2><p>Configure system policies and monitor security logs.</p></div>
    <div class="two-col">
      <div class="card">
        <h4 style="font-size:16px;font-weight:800;color:var(--slate-900);display:flex;align-items:center;gap:8px;margin-bottom:20px">
          <span style="color:var(--blue)">${icon('shield',18)}</span> Security Policies
        </h4>
        ${policies.map((p,i) => `
          <div class="policy-row">
            <div class="policy-info">
              <div class="policy-name">${p.label}</div>
              <div class="policy-desc">${p.desc}</div>
            </div>
            <div class="toggle-pill ${p.on?'on':'off'}" onclick="togglePolicy(${i},this)"><div class="toggle-thumb"></div></div>
          </div>`).join('')}
        <button class="btn" style="width:100%;justify-content:center;margin-top:8px;background:var(--slate-900);color:white;border:none">Save Security Configuration</button>
      </div>
      <div class="card">
        <h4 style="font-size:16px;font-weight:800;color:var(--slate-900);display:flex;align-items:center;gap:8px;margin-bottom:20px">
          <span style="color:var(--blue)">${icon('history',18)}</span> Access Logs
        </h4>
        ${logs.map(l => `
          <div class="access-log">
            <div>
              <div style="display:flex;align-items:center">
                <span style="font-weight:700;color:var(--slate-900);font-size:13.5px">${l.user}</span>
                <span class="access-tag ${l.ok?'success':'fail'}">${l.action}</span>
              </div>
              <div class="access-meta">IP: ${l.ip} • ${l.time}</div>
            </div>
            ${icon('chevron-right')}
          </div>`).join('')}
        <button class="btn btn-secondary" style="width:100%;justify-content:center;margin-top:10px">View Full Audit Trail</button>
      </div>
    </div>`;
}
function togglePolicy(i, el) {
  el.classList.toggle('on'); el.classList.toggle('off');
}

// ===== MODAL HELPERS =====
function showModal(html, options = {}) {
  const modalBox = document.getElementById('modal-box');
  modalBox.innerHTML = html;
  modalBox.className = 'modal-box';
  if (options.wide) modalBox.classList.add('wide');
  if (options.fullview) modalBox.classList.add('fullview');
  document.getElementById('modal-overlay').classList.remove('hidden');
}
function closeModal(e) {
  if (!e || e.target === document.getElementById('modal-overlay')) {
    document.getElementById('modal-overlay').classList.add('hidden');
    document.getElementById('modal-box').innerHTML = '';
    if (micRecognition && isMicOn) { micRecognition.stop(); isMicOn = false; }
  }
}

// ===== FILE STORAGE (IndexedDB) =====
let db = null;
const DB_NAME = 'PractiAI_Files';
const DB_VERSION = 1;
const STORE_NAME = 'files';

function initFileStorage() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    
    request.onerror = () => reject(request.error);
    
    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };
    
    request.onupgradeneeded = (event) => {
      const database = event.target.result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        const store = database.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('name', 'name', { unique: false });
        store.createIndex('type', 'type', { unique: false });
        store.createIndex('date', 'date', { unique: false });
      }
    };
  });
}

async function saveFile(file) {
  if (!db) await initFileStorage();
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    
    const fileData = {
      id: 'file_' + Date.now(),
      name: file.name,
      type: file.type,
      size: file.size,
      date: new Date().toISOString(),
      blob: file
    };
    
    const request = store.add(fileData);
    request.onsuccess = () => resolve(fileData);
    request.onerror = () => reject(request.error);
  });
}

async function getAllFiles() {
  if (!db) await initFileStorage();
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAll();
    
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function deleteFile(fileId) {
  if (!db) await initFileStorage();
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.delete(fileId);
    
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

async function loadUploadedFiles() {
  try {
    const files = await getAllFiles();
    state.uploadedFiles = files;
  } catch (e) {
    console.error('Error loading files:', e);
    state.uploadedFiles = [];
  }
}

// ===== FILE UPLOAD =====
function getFileIcon(type) {
  if (type.includes('pdf')) return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/></svg>';
  if (type.includes('image')) return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"/></svg>';
  if (type.includes('word') || type.includes('document')) return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/></svg>';
  return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/></svg>';
}

function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

async function handleFileUpload(file) {
  const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/gif', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
  
  if (!validTypes.includes(file.type)) {
    alert('Unsupported file type. Please upload PDF, Images, or DOCX files.');
    return;
  }
  
  if (file.size > 10 * 1024 * 1024) {
    alert('File too large. Maximum size is 10MB.');
    return;
  }
  
  try {
    const savedFile = await saveFile(file);
    state.uploadedFiles.push(savedFile);
    alert('File uploaded successfully!');
    renderModule('content');
  } catch (e) {
    console.error('Upload error:', e);
    alert('Error uploading file.');
  }
}

function setupUploadZone() {
  const dropzone = document.getElementById('upload-dropzone');
  if (!dropzone) return;
  
  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('drag-over');
  });
  
  dropzone.addEventListener('dragleave', () => {
    dropzone.classList.remove('drag-over');
  });
  
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('drag-over');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  });
  
  const fileInput = document.getElementById('file-input');
  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      if (e.target.files.length > 0) {
        handleFileUpload(e.target.files[0]);
      }
    });
  }
}

// ===== FILE MANAGER =====
function renderMyFiles() {
  if (state.uploadedFiles.length === 0) {
    return `
      <div class="empty-state" style="padding:40px">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" style="opacity:0.3;margin:0 auto 12px"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/></svg>
        <p>No files uploaded yet</p>
      </div>`;
  }
  
  return state.uploadedFiles.map(f => {
    const isDocx = f.type.includes('word') || f.name.endsWith('.docx');
    const isImage = f.type.includes('image');
    const isPdf = f.type.includes('pdf');
    
    return `
    <div class="file-card">
      <div class="file-card-icon">${getFileIcon(f.type)}</div>
      <div class="file-card-info">
        <div class="file-card-name">${f.name}</div>
        <div class="file-card-meta">${formatFileSize(f.size)} • ${fmtDate(f.date)}</div>
      </div>
      <div class="file-card-actions">
        ${isDocx ? `
        <button class="file-action-btn" onclick="viewDocxModal('${f.id}')" title="View">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
        </button>
        <button class="file-action-btn" onclick="editDocxModal('${f.id}')" title="Edit">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18.75V8.25a2.25 2.25 0 012.25-2.25H11"/></svg>
        </button>
        <button class="file-action-btn" onclick="exportToPdfFromFile('${f.id}')" title="Export to PDF">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/></svg>
        </button>
        ` : isPdf ? `
        <button class="file-action-btn" onclick="viewUploadedFile('${f.id}')" title="View PDF">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
        </button>
        ` : isImage ? `
        <button class="file-action-btn" onclick="viewUploadedFile('${f.id}')" title="View Image">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
        </button>
        ` : ''}
        <button class="file-action-btn" onclick="downloadFile('${f.id}')" title="Download">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"/></svg>
        </button>
        <button class="file-action-btn delete" onclick="removeUploadedFile('${f.id}')" title="Delete">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"/></svg>
        </button>
      </div>
    </div>`;
  }).join('');
}

async function viewUploadedFile(fileId) {
  const file = state.uploadedFiles.find(f => f.id === fileId);
  if (!file) return;
  
  if (file.type.includes('image')) {
    const url = URL.createObjectURL(file.blob);
    showModal(`
      <div class="modal-header"><h3>${file.name}</h3><button class="modal-close" onclick="closeModal()"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg></button></div>
      <div class="modal-body no-padding" style="text-align:center;background:var(--slate-900);display:flex;align-items:center;justify-content:center;min-height:60vh">
        <img src="${url}" style="max-width:100%;max-height:80vh;object-fit:contain" />
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="closeModal()">Close</button>
        <button class="btn btn-primary" onclick="downloadFile('${file.id}')">${icon('file-up')} Download</button>
      </div>`, { fullview: true });
  } else if (file.type.includes('pdf')) {
    const url = URL.createObjectURL(file.blob);
    showModal(`
      <div class="modal-header"><h3>${file.name}</h3><button class="modal-close" onclick="closeModal()"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg></button></div>
      <div class="modal-body no-padding" style="background:var(--slate-900)">
        <iframe src="${url}" style="width:100%;height:80vh;border:none"></iframe>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="closeModal()">Close</button>
        <button class="btn btn-primary" onclick="downloadFile('${file.id}')">${icon('file-up')} Download</button>
      </div>`, { fullview: true });
  } else {
    alert('Preview not available for this file type. Use Download to open.');
  }
}

function downloadFile(fileId) {
  const file = state.uploadedFiles.find(f => f.id === fileId);
  if (!file) return;
  
  const url = URL.createObjectURL(file.blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = file.name;
  a.click();
  URL.revokeObjectURL(url);
}

async function removeUploadedFile(fileId) {
  if (!confirm('Are you sure you want to delete this file?')) return;
  
  try {
    await deleteFile(fileId);
    state.uploadedFiles = state.uploadedFiles.filter(f => f.id !== fileId);
    renderModule('content');
  } catch (e) {
    console.error('Delete error:', e);
    alert('Error deleting file.');
  }
}

// ===== DOCX VIEWING, EDITING & PDF EXPORT =====
async function convertDocxToHtml(blob) {
  try {
    const arrayBuffer = await blob.arrayBuffer();
    const result = await mammoth.convertToHtml({ arrayBuffer });
    return result.value;
  } catch (e) {
    console.error('DOCX conversion error:', e);
    return '<p style="color:red">Error converting DOCX to HTML</p>';
  }
}

async function viewDocxModal(fileId) {
  const file = state.uploadedFiles.find(f => f.id === fileId);
  if (!file) return;
  
  const htmlContent = await convertDocxToHtml(file.blob);
  
  showModal(`
    <div class="modal-header"><h3>${file.name}</h3><button class="modal-close" onclick="closeModal()"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg></button></div>
    <div class="modal-body docx-preview-body no-padding">
      <div class="docx-preview-content">${htmlContent}</div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Close</button>
      <button class="btn btn-secondary" onclick="editDocxModal('${file.id}')">${icon('file-text-sm')} Edit</button>
      <button class="btn btn-primary" onclick="exportToPdfFromFile('${file.id}')">${icon('file-up')} Export to PDF</button>
    </div>`, { fullview: true });
}

async function editDocxModal(fileId) {
  const file = state.uploadedFiles.find(f => f.id === fileId);
  if (!file) return;
  
  const htmlContent = await convertDocxToHtml(file.blob);
  const editableContent = makeContentEditable(htmlContent);
  
  window.currentEditingFileId = fileId;
  
  showModal(`
    <div class="modal-header"><h3>Edit: ${file.name}</h3><button class="modal-close" onclick="closeModal()"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg></button></div>
    <div class="modal-body docx-preview-body no-padding">
      <div class="docx-editor-toolbar">
        <button class="editor-tool-btn" onclick="execCmd('bold')" title="Bold"><b>B</b></button>
        <button class="editor-tool-btn" onclick="execCmd('italic')" title="Italic"><i>I</i></button>
        <button class="editor-tool-btn" onclick="execCmd('underline')" title="Underline"><u>U</u></button>
        <span class="editor-sep"></span>
        <button class="editor-tool-btn" onclick="execCmd('justifyLeft')" title="Align Left">≡</button>
        <button class="editor-tool-btn" onclick="execCmd('justifyCenter')" title="Align Center">≡</button>
        <button class="editor-tool-btn" onclick="execCmd('justifyRight')" title="Align Right">≡</button>
        <span class="editor-sep"></span>
        <button class="editor-tool-btn" onclick="addFormField()" title="Add Form Field">＋▢</button>
      </div>
      <div class="docx-editor-content" contenteditable="true" id="docx-editor">${editableContent}</div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="saveEditedDocx()">${icon('file-up')} Save Changes</button>
    </div>`, { wide: true });
}

function makeContentEditable(html) {
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = html;
  
  const processNode = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      return node;
    }
    if (node.nodeType === Node.ELEMENT_NODE) {
      const tagName = node.tagName.toLowerCase();
      if (['p', 'div', 'span', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'td', 'th', 'tr', 'table', 'ul', 'ol'].includes(tagName)) {
        node.setAttribute('contenteditable', 'true');
      }
      if (tagName === 'table') {
        node.setAttribute('border', '1');
        node.style.borderCollapse = 'collapse';
      }
    }
    node.childNodes.forEach(child => processNode(child));
    return node;
  };
  
  processNode(tempDiv);
  return tempDiv.innerHTML;
}

function execCmd(command) {
  document.execCommand(command, false, null);
}

function addFormField() {
  const editor = document.getElementById('docx-editor');
  if (!editor) return;
  
  const fieldWrapper = document.createElement('div');
  fieldWrapper.className = 'form-field-wrapper';
  fieldWrapper.innerHTML = `
    <label class="form-field-label" contenteditable="true">Field Label:</label>
    <input type="text" class="form-field-input" placeholder="Enter value..." />
  `;
  editor.appendChild(fieldWrapper);
}

async function saveEditedDocx() {
  const fileId = window.currentEditingFileId;
  if (!fileId) return;
  
  const editor = document.getElementById('docx-editor');
  if (!editor) return;
  
  const htmlContent = editor.innerHTML;
  
  const file = state.uploadedFiles.find(f => f.id === fileId);
  if (!file) return;
  
  const { Document, Packer, Paragraph, TextRun, HeadingLevel } = docx;
  
  const paragraphs = [];
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = htmlContent;
  
  tempDiv.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li').forEach(el => {
    const text = el.innerText.trim();
    if (text) {
      if (el.tagName.match(/^H[1-6]$/i)) {
        paragraphs.push(new Paragraph({ text, heading: HeadingLevel.HEADING_1 }));
      } else {
        paragraphs.push(new Paragraph({ text }));
      }
    }
  });
  
  tempDiv.querySelectorAll('.form-field-wrapper').forEach(wrapper => {
    const label = wrapper.querySelector('.form-field-label')?.innerText || 'Field';
    const value = wrapper.querySelector('.form-field-input')?.value || '';
    paragraphs.push(new Paragraph({ text: `${label}: ${value}` }));
  });
  
  if (paragraphs.length === 0) {
    paragraphs.push(new Paragraph({ text: 'Document content' }));
  }
  
  const docObj = new Document({
    sections: [{
      properties: {},
      children: paragraphs,
    }],
  });
  
  const blob = await Packer.toBlob(docObj);
  
  try {
    await deleteFile(fileId);
    
    const newFileData = {
      id: fileId,
      name: file.name,
      type: file.type,
      size: blob.size,
      date: new Date().toISOString(),
      blob: blob
    };
    
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    await store.add(newFileData);
    
    const fileIndex = state.uploadedFiles.findIndex(f => f.id === fileId);
    if (fileIndex > -1) {
      state.uploadedFiles[fileIndex] = newFileData;
    }
    
    alert('Document saved successfully!');
    closeModal();
    renderModule('content');
  } catch (e) {
    console.error('Save error:', e);
    alert('Error saving document.');
  }
}

async function exportToPdfFromFile(fileId) {
  const file = state.uploadedFiles.find(f => f.id === fileId);
  if (!file) return;
  
  if (file.type.includes('word') || file.name.endsWith('.docx')) {
    const htmlContent = await convertDocxToHtml(file.blob);
    exportToPdf(htmlContent, file.name.replace('.docx', '.pdf'));
  } else if (file.type.includes('image') || file.type.includes('jpeg') || file.type.includes('png')) {
    const imgHtml = `<div style="padding:40px;text-align:center"><img src="${URL.createObjectURL(file.blob)}" style="max-width:100%;height:auto" /></div>`;
    exportToPdf(imgHtml, file.name.replace(/\.[^/.]+$/, '.pdf'));
  } else {
    alert('PDF export not supported for this file type. Please use a DOCX or Image file.');
  }
}

function exportToPdf(htmlContent, filename = 'document.pdf') {
  const container = document.createElement('div');
  container.innerHTML = `
    <style>
      .pdf-export-container {
        font-family: 'Calibri', 'Arial', sans-serif;
        font-size: 12pt;
        line-height: 1.5;
        padding: 40px;
        max-width: 800px;
        margin: 0 auto;
        background: white;
      }
      .pdf-export-container h1 { font-size: 24pt; margin-bottom: 12px; }
      .pdf-export-container h2 { font-size: 18pt; margin-bottom: 10px; }
      .pdf-export-container p { margin-bottom: 10px; }
      .pdf-export-container table { border-collapse: collapse; width: 100%; margin: 10px 0; }
      .pdf-export-container td, .pdf-export-container th { border: 1px solid #ccc; padding: 8px; }
      .pdf-export-container ul, .pdf-export-container ol { margin: 10px 0; padding-left: 20px; }
    </style>
    <div class="pdf-export-container">${htmlContent}</div>
  `;
  
  document.body.appendChild(container);
  
  const opt = {
    margin: [10, 10, 10, 10],
    filename: filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };
  
  html2pdf().set(opt).from(container).save().then(() => {
    document.body.removeChild(container);
  });
}

// ===== TEMPLATE SYSTEM =====
const templateFields = {
  Resume: [
    { id: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Juan Dela Cruz' },
    { id: 'email', label: 'Email', type: 'email', placeholder: 'juan@email.com' },
    { id: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+63 912 345 6789' },
    { id: 'address', label: 'Address', type: 'text', placeholder: 'Marikina City, Philippines' },
    { id: 'objective', label: 'Career Objective', type: 'textarea', placeholder: 'Describe your career goals...' },
    { id: 'education', label: 'Education', type: 'textarea', placeholder: 'Degree, School, Year Graduated...' },
    { id: 'experience', label: 'Work Experience', type: 'textarea', placeholder: 'Company, Position, Duration...' },
    { id: 'skills', label: 'Skills', type: 'textarea', placeholder: 'List your technical skills...' },
  ],
  MOA: [
    { id: 'studentName', label: 'Student Name', type: 'text', placeholder: 'Full name' },
    { id: 'companyName', label: 'Company Name', type: 'text', placeholder: 'Company name' },
    { id: 'companyAddress', label: 'Company Address', type: 'text', placeholder: 'Company address' },
    { id: 'department', label: 'Department', type: 'text', placeholder: 'Department/Unit' },
    { id: 'startDate', label: 'Start Date', type: 'date' },
    { id: 'endDate', label: 'End Date', type: 'date' },
    { id: 'supervisor', label: 'Supervisor', type: 'text', placeholder: 'Supervisor name' },
    { id: 'terms', label: 'Terms & Conditions', type: 'textarea', placeholder: 'Enter terms and conditions...' },
  ],
  DTR: [
    { id: 'date', label: 'Date', type: 'date' },
    { id: 'timeIn', label: 'Time In', type: 'time', value: '08:00' },
    { id: 'timeOut', label: 'Time Out', type: 'time', value: '17:00' },
    { id: 'breakDuration', label: 'Break Duration (hours)', type: 'number', value: '1', step: '0.5' },
    { id: 'activity', label: 'Activity/Task', type: 'textarea', placeholder: 'Describe your tasks for the day...' },
    { id: 'supervisorSign', label: 'Supervisor Signature', type: 'text', placeholder: 'Supervisor name' },
  ],
  Journal: [
    { id: 'date', label: 'Date', type: 'date' },
    { id: 'title', label: 'Entry Title', type: 'text', placeholder: 'Topic or title of the entry' },
    { id: 'learning', label: 'Learning Points', type: 'textarea', placeholder: 'What did you learn?' },
    { id: 'challenges', label: 'Challenges Faced', type: 'textarea', placeholder: 'What difficulties did you encounter?' },
    { id: 'solutions', label: 'Solutions Applied', type: 'textarea', placeholder: 'How did you solve the challenges?' },
    { id: 'reflection', label: 'Personal Reflection', type: 'textarea', placeholder: 'Your thoughts and feelings...' },
  ],
  Letter: [
    { id: 'letterType', label: 'Letter Type', type: 'select', options: ['Leave Request', 'Recommendation', 'Introduction', 'Complaint', 'General'] },
    { id: 'fromName', label: 'Your Name', type: 'text', placeholder: 'Your full name' },
    { id: 'fromAddress', label: 'Your Address', type: 'text', placeholder: 'Your address' },
    { id: 'recipientName', label: 'Recipient Name', type: 'text', placeholder: 'Mr. Juan Dela Cruz' },
    { id: 'recipientTitle', label: 'Job Title', type: 'text', placeholder: 'HR Manager' },
    { id: 'companyName', label: 'Company', type: 'text', placeholder: 'ABC Corporation' },
    { id: 'companyAddress', label: 'Company Address', type: 'text', placeholder: 'Manila, Philippines' },
    { id: 'subject', label: 'Subject', type: 'text', placeholder: 'Letter subject line' },
    { id: 'body', label: 'Letter Body', type: 'textarea', rows: 8, placeholder: 'Write your letter content here...' },
    { id: 'closing', label: 'Closing', type: 'text', value: 'Sincerely' },
  ],
};

function openTemplateModal(docType) {
  const fields = templateFields[docType] || [];
  const fieldHtml = fields.map(f => `
    <div class="form-group ${f.type === 'textarea' ? 'full' : ''}">
      <label class="form-label">${f.label}</label>
      ${f.type === 'textarea' 
        ? `<textarea class="form-textarea" id="tmpl_${f.id}" rows="${f.rows || 3}" placeholder="${f.placeholder || ''}"></textarea>`
        : f.type === 'select'
          ? `<select class="form-select" id="tmpl_${f.id}">${(f.options || []).map(o => `<option value="${o}">${o}</option>`).join('')}</select>`
          : `<input class="form-input" type="${f.type}" id="tmpl_${f.id}" placeholder="${f.placeholder || ''}" ${f.value ? 'value="'+f.value+'"' : ''} ${f.step ? 'step="'+f.step+'"' : ''}>`
      }
    </div>
  `).join('');
  
  showModal(`
    <div class="modal-header"><h3>Create ${docType} from Template</h3><button class="modal-close" onclick="closeModal()"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg></button></div>
    <div class="modal-body">
      <div class="form-grid">${fieldHtml}</div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="generateFromTemplate('${docType}')">Generate ${docType}</button>
    </div>`);
}

async function generateFromTemplate(docType) {
  const fields = templateFields[docType] || [];
  const data = {};
  
  fields.forEach(f => {
    const el = document.getElementById('tmpl_' + f.id);
    if (el) data[f.id] = el.value;
  });
  
  const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType } = docx;
  
  let content = [];
  
  if (docType === 'Resume') {
    content = [
      new Paragraph({ text: 'RESUME', heading: HeadingLevel.TITLE }),
      new Paragraph({ text: '', spacing: { after: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Personal Information', bold: true })] }),
      new Paragraph({ text: 'Name: ' + (data.fullName || 'N/A') }),
      new Paragraph({ text: 'Email: ' + (data.email || 'N/A') }),
      new Paragraph({ text: 'Phone: ' + (data.phone || 'N/A') }),
      new Paragraph({ text: 'Address: ' + (data.address || 'N/A') }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Career Objective', bold: true })] }),
      new Paragraph({ text: data.objective || 'N/A' }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Education', bold: true })] }),
      new Paragraph({ text: data.education || 'N/A' }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Work Experience', bold: true })] }),
      new Paragraph({ text: data.experience || 'N/A' }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Skills', bold: true })] }),
      new Paragraph({ text: data.skills || 'N/A' }),
    ];
  } else if (docType === 'MOA') {
    content = [
      new Paragraph({ text: 'MEMORANDUM OF AGREEMENT', heading: HeadingLevel.TITLE }),
      new Paragraph({ text: '', spacing: { after: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Parties', bold: true })] }),
      new Paragraph({ text: 'Student: ' + (data.studentName || 'N/A') }),
      new Paragraph({ text: 'Company: ' + (data.companyName || 'N/A') }),
      new Paragraph({ text: 'Address: ' + (data.companyAddress || 'N/A') }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Practicum Details', bold: true })] }),
      new Paragraph({ text: 'Department: ' + (data.department || 'N/A') }),
      new Paragraph({ text: 'Supervisor: ' + (data.supervisor || 'N/A') }),
      new Paragraph({ text: 'Duration: ' + (data.startDate || 'N/A') + ' to ' + (data.endDate || 'N/A') }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Terms & Conditions', bold: true })] }),
      new Paragraph({ text: data.terms || 'Standard OJT terms apply.' }),
    ];
  } else if (docType === 'DTR') {
    const totalHours = (() => {
      const tIn = data.timeIn ? new Date('1970-01-01T' + data.timeIn) : new Date('1970-01-01T08:00');
      const tOut = data.timeOut ? new Date('1970-01-01T' + data.timeOut) : new Date('1970-01-01T17:00');
      const breakDur = parseFloat(data.breakDuration) || 1;
      return ((tOut - tIn) / (1000 * 60 * 60) - breakDur).toFixed(1);
    })();
    
    const dtrRows = [
      new TableRow({
        children: [
          new TableCell({ children: [new Paragraph({ text: 'Date', bold: true })] }),
          new TableCell({ children: [new Paragraph({ text: 'Time In', bold: true })] }),
          new TableCell({ children: [new Paragraph({ text: 'Time Out', bold: true })] }),
          new TableCell({ children: [new Paragraph({ text: 'Break', bold: true })] }),
          new TableCell({ children: [new Paragraph({ text: 'Total Hours', bold: true })] }),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({ children: [new Paragraph({ text: data.date || 'N/A' })] }),
          new TableCell({ children: [new Paragraph({ text: data.timeIn || '08:00' })] }),
          new TableCell({ children: [new Paragraph({ text: data.timeOut || '17:00' })] }),
          new TableCell({ children: [new Paragraph({ text: (data.breakDuration || '1') + ' hr' })] }),
          new TableCell({ children: [new Paragraph({ text: totalHours })] }),
        ],
      }),
    ];
    
    content = [
      new Paragraph({ text: 'DAILY TIME RECORD', heading: HeadingLevel.TITLE }),
      new Paragraph({ text: '', spacing: { after: 200 } }),
      new Table({ rows: dtrRows, width: { size: 100, type: WidthType.PERCENTAGE } }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Activity', bold: true })] }),
      new Paragraph({ text: data.activity || 'No activity recorded' }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Supervisor: ' + (data.supervisorSign || 'N/A'), bold: true })] }),
    ];
  } else if (docType === 'Journal') {
    content = [
      new Paragraph({ text: 'WEEKLY JOURNAL', heading: HeadingLevel.TITLE }),
      new Paragraph({ text: 'Date: ' + (data.date || 'N/A'), spacing: { after: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Title: ' + (data.title || 'N/A'), bold: true })] }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Learning Points', bold: true })] }),
      new Paragraph({ text: data.learning || 'N/A' }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Challenges Faced', bold: true })] }),
      new Paragraph({ text: data.challenges || 'N/A' }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Solutions Applied', bold: true })] }),
      new Paragraph({ text: data.solutions || 'N/A' }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Personal Reflection', bold: true })] }),
      new Paragraph({ text: data.reflection || 'N/A' }),
    ];
  } else if (docType === 'Letter') {
    const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    content = [
      new Paragraph({ text: data.fromName || 'N/A', alignment: 'right' }),
      new Paragraph({ text: data.fromAddress || '', alignment: 'right' }),
      new Paragraph({ text: '', spacing: { before: 100 } }),
      new Paragraph({ text: today, alignment: 'right' }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ text: data.recipientName || 'N/A' }),
      new Paragraph({ text: data.recipientTitle || '' }),
      new Paragraph({ text: data.companyName || '' }),
      new Paragraph({ text: data.companyAddress || '' }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Subject: ' + (data.subject || 'N/A'), bold: true })] }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ text: 'Dear ' + (data.recipientTitle ? data.recipientTitle + ' ' + data.recipientName.split(' ').pop() : data.recipientName || 'Sir/Madam') + ',' }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ text: data.body || 'N/A' }),
      new Paragraph({ text: '', spacing: { before: 300 } }),
      new Paragraph({ text: (data.closing || 'Sincerely') + ',' }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ text: data.fromName || 'N/A', spacing: { before: 100 } }),
    ];
  }
  
  const docObj = new Document({
    sections: [{
      properties: {},
      children: [
        new Paragraph({ text: 'PRACTIAI - ' + docType.toUpperCase(), heading: HeadingLevel.TITLE }),
        new Paragraph({ children: [new TextRun({ text: 'Generated: ' + new Date().toLocaleString(), italics: true })] }),
        new Paragraph({ text: '', spacing: { before: 300 } }),
        ...content,
        new Paragraph({ text: '', spacing: { before: 300 } }),
        new Paragraph({ children: [new TextRun({ text: '--- Generated by PractiAI ---', italics: true, color: '666666' })] }),
      ],
    }],
  });
  
  const blob = await Packer.toBlob(docObj);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = docType + '_Template_' + Date.now() + '.docx';
  a.click();
  URL.revokeObjectURL(url);
  
  const newDoc = {
    id: 'new-' + Date.now(),
    type: docType,
    status: 'Pending',
    dateSubmitted: new Date().toISOString(),
    content: docType + ' generated from template',
    hoursRendered: docType === 'DTR' ? 8 : 0
  };
  state.docs.unshift(newDoc);
  state.logs.unshift({ id: 'log-' + Date.now(), action: 'Document Created', details: 'Created new ' + docType + ' from template', timestamp: new Date().toISOString() });
  
  closeModal();
  renderModule('content');
}

// ===== PDF VIEWER =====
function openPDFViewer(doc) {
  window.currentDocForExport = { ...doc };
  const html = `
    <div class="modal-header"><h3>${doc.type}: ${doc.content.substring(0, 40)}...</h3><button class="modal-close" onclick="closeModal()"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg></button></div>
    <div class="modal-body no-padding" style="display:flex;align-items:center;justify-content:center;background:var(--slate-900)">
      <div id="pdf-container" style="width:100%;height:80vh;display:flex;align-items:center;justify-content:center;background:var(--slate-100)">
        <div style="text-align:center;color:var(--slate-500)">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" style="margin:0 auto 12px;opacity:0.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/></svg>
          <p style="font-size:14px">PDF Viewer</p>
          <p style="font-size:12px;margin-top:4px">Document ID: ${doc.id}</p>
          <p style="font-size:12px;margin-top:4px">Submitted: ${fmtDate(doc.dateSubmitted)}</p>
        </div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Close</button>
      <button class="btn btn-primary" onclick="generateDocxFromStored()">${icon('file-up')} Export as DOCX</button>
    </div>`;
  
  showModal(html, { fullview: true });
}

function generateDocxFromStored() {
  if (window.currentDocForExport) {
    generateDocx(window.currentDocForExport);
  }
}

function generateDocxFromDoc(doc) {
  generateDocx(doc);
}

// ===== DOCX GENERATION =====
async function generateDocx(doc) {
  const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType } = docx;
  
  let content = [];
  
  if (doc.type === 'Resume') {
    content = [
      new Paragraph({ text: 'RESUME', heading: HeadingLevel.HEADING_1 }),
      new Paragraph({ text: '', spacing: { after: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Personal Information', bold: true })] }),
      new Paragraph({ text: 'Name: ' + (state.profileData?.name || 'N/A') }),
      new Paragraph({ text: 'Program: ' + (state.profileData?.program || 'N/A') + ' - ' + (state.profileData?.section || 'N/A') }),
      new Paragraph({ text: 'Email: ' + (state.profileData?.email || 'N/A') }),
      new Paragraph({ text: 'Contact: ' + (state.profileData?.contactNumber || 'N/A') }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Document Content', bold: true })] }),
      new Paragraph({ text: doc.content }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ text: 'Status: ' + doc.status }),
      new Paragraph({ text: 'Submitted: ' + fmtDate(doc.dateSubmitted) }),
    ];
  } else if (doc.type === 'MOA') {
    content = [
      new Paragraph({ text: 'MEMORANDUM OF AGREEMENT', heading: HeadingLevel.HEADING_1 }),
      new Paragraph({ text: '', spacing: { after: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Agreement Details', bold: true })] }),
      new Paragraph({ text: 'This document serves as the official Memorandum of Agreement between the student and the host company for the OJT practicum program.' }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Document Information', bold: true })] }),
      new Paragraph({ text: 'Content: ' + doc.content }),
      new Paragraph({ text: 'Status: ' + doc.status }),
      new Paragraph({ text: 'Submission Date: ' + fmtDate(doc.dateSubmitted) }),
      new Paragraph({ text: 'Document ID: ' + doc.id }),
    ];
  } else if (doc.type === 'DTR') {
    const dtrRows = [
      new TableRow({
        children: [
          new TableCell({ children: [new Paragraph({ text: 'Date', bold: true })] }),
          new TableCell({ children: [new Paragraph({ text: 'Time In', bold: true })] }),
          new TableCell({ children: [new Paragraph({ text: 'Time Out', bold: true })] }),
          new TableCell({ children: [new Paragraph({ text: 'Hours', bold: true })] }),
          new TableCell({ children: [new Paragraph({ text: 'Activity', bold: true })] }),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({ children: [new Paragraph({ text: fmtDate(doc.dateSubmitted) })] }),
          new TableCell({ children: [new Paragraph({ text: '8:00 AM' })] }),
          new TableCell({ children: [new Paragraph({ text: '5:00 PM' })] }),
          new TableCell({ children: [new Paragraph({ text: '8' })] }),
          new TableCell({ children: [new Paragraph({ text: doc.content.substring(0, 30) + '...' })] }),
        ],
      }),
    ];
    content = [
      new Paragraph({ text: 'DAILY TIME RECORD', heading: HeadingLevel.HEADING_1 }),
      new Paragraph({ text: '', spacing: { after: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'OJT Hours Log', bold: true })] }),
      new Paragraph({ text: 'Total Hours Rendered: ' + (doc.hoursRendered || 0) + ' hours' }),
      new Table({ rows: dtrRows, width: { size: 100, type: WidthType.PERCENTAGE } }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Document Details', bold: true })] }),
      new Paragraph({ text: 'Status: ' + doc.status }),
      new Paragraph({ text: 'Submitted: ' + fmtDate(doc.dateSubmitted) }),
      new Paragraph({ text: 'Document ID: ' + doc.id }),
    ];
  } else if (doc.type === 'Journal') {
    content = [
      new Paragraph({ text: 'WEEKLY JOURNAL', heading: HeadingLevel.HEADING_1 }),
      new Paragraph({ text: '', spacing: { after: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Learning Experience Report', bold: true })] }),
      new Paragraph({ text: 'Date: ' + fmtDate(doc.dateSubmitted) }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ children: [new TextRun({ text: 'Journal Entry:', bold: true })] }),
      new Paragraph({ text: doc.content }),
      new Paragraph({ text: '', spacing: { before: 200 } }),
      new Paragraph({ text: 'Status: ' + doc.status }),
      new Paragraph({ text: 'Document ID: ' + doc.id }),
    ];
  } else {
    content = [
      new Paragraph({ text: 'DOCUMENT: ' + doc.type, heading: HeadingLevel.HEADING_1 }),
      new Paragraph({ text: '', spacing: { after: 200 } }),
      new Paragraph({ text: 'Content: ' + doc.content }),
      new Paragraph({ text: 'Status: ' + doc.status }),
      new Paragraph({ text: 'Submitted: ' + fmtDate(doc.dateSubmitted) }),
      new Paragraph({ text: 'Document ID: ' + doc.id }),
    ];
  }
  
  const docObj = new Document({
    sections: [{
      properties: {},
      children: [
        new Paragraph({ text: 'PRACTIAI - DOCUMENT EXPORT', heading: HeadingLevel.TITLE }),
        new Paragraph({ children: [new TextRun({ text: 'Generated: ' + new Date().toLocaleString(), italics: true })] }),
        new Paragraph({ text: '', spacing: { before: 300 } }),
        ...content,
        new Paragraph({ text: '', spacing: { before: 300 } }),
        new Paragraph({ children: [new TextRun({ text: '--- Generated by PractiAI ---', italics: true, color: '666666' })] }),
      ],
    }],
  });
  
  const blob = await Packer.toBlob(docObj);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = doc.type + '_' + doc.id + '_' + Date.now() + '.docx';
  a.click();
  URL.revokeObjectURL(url);
}
