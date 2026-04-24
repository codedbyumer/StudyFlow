import React from 'react';
import {
  LayoutDashboard, FileText, CheckSquare, BarChart2, Shield, Zap, ChevronRight
} from 'lucide-react';

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'notes', label: 'Notes', icon: FileText },
  { key: 'tasks', label: 'Tasks', icon: CheckSquare },
  { key: 'insights', label: 'Insights', icon: BarChart2 },
  { key: 'cyber', label: 'Cyber Tips', icon: Shield },
];

export default function Sidebar({ page, setPage }) {
  return (
    <aside style={{
      width: 220, background: 'var(--surface)', borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, height: '100vh', flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 32, height: 32, background: 'var(--accent)', borderRadius: 8,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Zap size={16} color="white" fill="white" />
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: 15, letterSpacing: '-0.3px' }}>StudyFlow</div>
          <div style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '0.6px', textTransform: 'uppercase' }}>Student Hub</div>
        </div>
      </div>

      {/* Nav */}
      <div style={{ padding: '12px 0', flex: 1 }}>
        <div style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '0.8px', textTransform: 'uppercase', padding: '8px 20px 6px', fontWeight: 500 }}>
          Menu
        </div>
        {NAV_ITEMS.map(({ key, label, icon: Icon }) => {
          const active = page === key;
          return (
            <div
              key={key}
              onClick={() => setPage(key)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '8px 20px',
                cursor: 'pointer', fontSize: 13.5, margin: '1px 8px', borderRadius: 8,
                background: active ? 'var(--accent-light)' : 'transparent',
                color: active ? 'var(--accent)' : 'var(--muted)',
                fontWeight: active ? 500 : 400,
              }}
            >
              <Icon size={16} style={{ opacity: active ? 1 : 0.7, flexShrink: 0 }} />
              <span style={{ flex: 1 }}>{label}</span>
              {active && <ChevronRight size={12} style={{ opacity: 0.5 }} />}
            </div>
          );
        })}
      </div>

      {/* User */}
      <div style={{ padding: '14px 20px', borderTop: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          <div style={{
            width: 30, height: 30, borderRadius: '50%', background: 'var(--accent)',
            color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 11, fontWeight: 600, flexShrink: 0,
          }}>AH</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 500 }}>Muhammad Umer</div>
            <div style={{ fontSize: 10, color: 'var(--muted)' }}>3rd Year · IT</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
