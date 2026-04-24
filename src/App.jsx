import React, { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Notes from './pages/Notes.jsx';
import Tasks from './pages/Tasks.jsx';
import Insights from './pages/Insights.jsx';
import CyberSecurity from './pages/CyberSecurity.jsx';
import { INIT_NOTES, INIT_TASKS } from './data/mockData.js';

const PAGE_TITLES = {
  dashboard: 'Dashboard',
  notes: 'Notes',
  tasks: 'Tasks',
  insights: 'Insights',
  cyber: 'Cyber Tips',
};

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [notes, setNotes] = useState(INIT_NOTES);
  const [tasks, setTasks] = useState(INIT_TASKS);
  const [activeNote, setActiveNote] = useState(INIT_NOTES[0].id);

  const pages = {
    dashboard: <Dashboard tasks={tasks} />,
    notes: <Notes notes={notes} setNotes={setNotes} activeNote={activeNote} setActiveNote={setActiveNote} />,
    tasks: <Tasks tasks={tasks} setTasks={setTasks} />,
    insights: <Insights tasks={tasks} />,
    cyber: <CyberSecurity />,
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar page={page} setPage={setPage} />

      <main style={{ flex: 1, overflowY: 'auto', minHeight: '100vh' }}>
        {/* Topbar */}
        <div style={{
          background: 'var(--surface)', borderBottom: '1px solid var(--border)',
          padding: '12px 28px', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 10,
        }}>
          <div style={{ fontWeight: 600, fontSize: 16, letterSpacing: '-0.3px' }}>
            {PAGE_TITLES[page]}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ fontSize: 12, color: 'var(--muted)' }}>
              📅 {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
            <div style={{
              width: 32, height: 32, borderRadius: '50%', background: 'var(--accent)',
              color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 12, fontWeight: 600, cursor: 'pointer',
            }}>MU</div>
          </div>
        </div>

        {/* Page content */}
        <div style={{ padding: 28 }}>
          {pages[page]}
        </div>
      </main>
    </div>
  );
}
