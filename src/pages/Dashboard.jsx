import React from 'react';
import { RECENT_ACTIVITY, CONTINUE_LEARNING } from '../data/mockData.js';

export default function Dashboard({ tasks }) {
  const pending = tasks.filter(t => !t.done).length;
  const completed = tasks.filter(t => t.done).length;

  return (
    <div>
      {/* Welcome banner */}
      <div style={{
        background: 'linear-gradient(135deg, #2d5be3 0%, #1a3fa8 100%)',
        borderRadius: 14, padding: '20px 24px', marginBottom: 20, color: 'white',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 4 }}>Good afternoon, Umer 👋</div>
          <div style={{ fontSize: 13, opacity: 0.8 }}>You have {pending} tasks pending. Keep pushing!</div>
        </div>
        <div style={{
          background: 'rgba(255,255,255,0.15)', borderRadius: 10, padding: '10px 16px',
          textAlign: 'center', fontSize: 12, fontWeight: 500,
        }}>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-1px' }}>🔥 5</div>
          <div style={{ opacity: 0.8 }}>Day Streak</div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 20 }}>
        {[
          { label: 'Total Notes', value: '12', change: '↑ 3 this week', up: true },
          { label: 'Tasks Pending', value: pending, change: `${pending} need attention`, up: false },
          { label: 'Tasks Completed', value: completed, change: '↑ Great progress!', up: true },
        ].map((s, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 12, padding: '18px 20px',
          }}>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 8, fontWeight: 500 }}>{s.label}</div>
            <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-1.5px', lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: 11, marginTop: 6, color: s.up ? 'var(--green)' : 'var(--red)' }}>{s.change}</div>
          </div>
        ))}
      </div>

      {/* Row 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
        {/* Activity */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: 14 }}>Recent Activity</div>
          {RECENT_ACTIVITY.map((a, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'flex-start', gap: 10,
              padding: '8px 0', borderBottom: i < RECENT_ACTIVITY.length - 1 ? '1px solid var(--border)' : 'none',
            }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: a.color, marginTop: 5, flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.4 }}>{a.text}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{a.time}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Continue Learning */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: 14 }}>Continue Learning</div>
          {CONTINUE_LEARNING.map((l, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '9px 0', borderBottom: i < CONTINUE_LEARNING.length - 1 ? '1px solid var(--border)' : 'none',
              cursor: 'pointer',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 8, background: l.color + '18',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0,
              }}>{l.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{l.title}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 1 }}>{l.sub}</div>
                <div style={{ height: 3, background: 'var(--border)', borderRadius: 2, marginTop: 5 }}>
                  <div style={{ height: '100%', borderRadius: 2, background: l.color, width: l.pct + '%' }} />
                </div>
              </div>
              <span style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'DM Mono' }}>{l.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
