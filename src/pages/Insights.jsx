import React from 'react';
import { WEEK_DATA } from '../data/mockData.js';

export default function Insights({ tasks }) {
  const maxH = Math.max(...WEEK_DATA.map(d => d.h));
  const todayIdx = 5; // Saturday highlighted
  const streakDays = [
    { d: 'M', done: true }, { d: 'T', done: true }, { d: 'W', done: true },
    { d: 'T', done: true }, { d: 'F', done: true }, { d: 'S', done: false }, { d: 'S', isToday: true },
  ];
  const completed = tasks.filter(t => t.done).length;
  const total = tasks.length;
  const score = Math.round((completed / total) * 70 + 30);

  const byPriority = ['high', 'med', 'low'].map(p => ({
    label: p === 'high' ? 'High Priority' : p === 'med' ? 'Medium' : 'Low',
    done: tasks.filter(t => t.priority === p && t.done).length,
    total: tasks.filter(t => t.priority === p).length,
    color: p === 'high' ? 'var(--red)' : p === 'med' ? 'var(--amber)' : 'var(--green)',
  }));

  return (
    <div>
      {/* Top row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 16, marginBottom: 16 }}>
        {/* Bar chart */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Weekly Study Hours</div>
            <div style={{ fontSize: 11, color: 'var(--muted)' }}>Total: <strong style={{ color: 'var(--text)' }}>24.5h</strong></div>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', height: 140 }}>
            {WEEK_DATA.map((d, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, flex: 1 }}>
                <span style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'DM Mono', fontWeight: 500 }}>{d.h}h</span>
                <div style={{
                  width: '100%', borderRadius: '5px 5px 0 0', minHeight: 4,
                  background: i === todayIdx ? 'var(--green)' : 'var(--accent)',
                  height: `${(d.h / maxH) * 100}px`,
                  opacity: i === todayIdx ? 1 : 0.75,
                }} />
                <span style={{ fontSize: 10, color: 'var(--muted)' }}>{d.d}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Score */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 12, padding: 20, textAlign: 'center',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: 16 }}>Productivity Score</div>
          <div style={{
            width: 90, height: 90, borderRadius: '50%',
            border: `4px solid var(--accent)`, display: 'flex',
            alignItems: 'center', justifyContent: 'center', flexDirection: 'column', marginBottom: 12,
          }}>
            <div style={{ fontSize: 26, fontWeight: 700, color: 'var(--accent)', letterSpacing: '-1px' }}>{score}</div>
            <div style={{ fontSize: 9, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>score</div>
          </div>
          <div style={{ fontSize: 13, color: 'var(--green)', fontWeight: 500, marginBottom: 4 }}>
            {score >= 70 ? 'Great work! 🎉' : 'Keep going! 💪'}
          </div>
          <div style={{ fontSize: 11, color: 'var(--muted)' }}>Based on tasks + study time</div>
        </div>
      </div>

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* Streak */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: 14 }}>Study Streak</div>
          <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
            {streakDays.map((d, i) => (
              <div key={i} style={{
                width: 34, height: 34, borderRadius: 8,
                background: d.done ? 'var(--accent)' : d.isToday ? 'var(--accent-light)' : 'var(--surface2)',
                color: d.done ? 'white' : d.isToday ? 'var(--accent)' : 'var(--muted)',
                border: d.isToday ? '1.5px solid var(--accent)' : '1.5px solid transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 500,
              }}>{d.d}</div>
            ))}
          </div>
          <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 8 }}>
            🔥 <span style={{ color: 'var(--accent)' }}>5-day streak</span> — Keep it going!
          </div>
          <div style={{ height: 1, background: 'var(--border)', marginBottom: 8 }} />
          <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>
            Studied 6 out of 7 days this week. Longest streak: <strong style={{ color: 'var(--text)' }}>12 days</strong>.
          </div>
        </div>

        {/* Task breakdown */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: 14 }}>Task Breakdown</div>
          {byPriority.map((r, i) => (
            <div key={i} style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5 }}>
                <span style={{ color: r.color, fontWeight: 500 }}>{r.label}</span>
                <span style={{ color: 'var(--muted)', fontFamily: 'DM Mono', fontSize: 11 }}>{r.done}/{r.total}</span>
              </div>
              <div style={{ height: 6, background: 'var(--border)', borderRadius: 3 }}>
                <div style={{
                  height: '100%', borderRadius: 3, background: r.color,
                  width: r.total ? `${(r.done / r.total) * 100}%` : '0%',
                  transition: 'width 0.5s ease',
                }} />
              </div>
            </div>
          ))}
          <div style={{ height: 1, background: 'var(--border)', marginBottom: 10 }} />
          <div style={{ fontSize: 12, color: 'var(--muted)' }}>
            Overall: <strong style={{ color: 'var(--text)' }}>{completed}/{total}</strong> tasks completed this week
          </div>
        </div>
      </div>
    </div>
  );
}
