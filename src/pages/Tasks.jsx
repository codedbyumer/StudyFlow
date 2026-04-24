import React, { useState } from 'react';
import { Plus, X, Check } from 'lucide-react';

const PRIORITY_STYLE = {
  high: { bg: '#fdecea', color: '#c0392b', label: 'High' },
  med: { bg: '#fef3e2', color: '#b35e0a', label: 'Med' },
  low: { bg: '#e8f5ee', color: '#1a7a4a', label: 'Low' },
};

export default function Tasks({ tasks, setTasks }) {
  const [filter, setFilter] = useState('all');
  const [newTask, setNewTask] = useState('');
  const [priority, setPriority] = useState('med');

  const filtered = filter === 'all' ? tasks
    : filter === 'pending' ? tasks.filter(t => !t.done)
    : tasks.filter(t => t.done);

  function addTask() {
    if (!newTask.trim()) return;
    setTasks([{ id: Date.now(), text: newTask.trim(), done: false, priority, dueDate: '' }, ...tasks]);
    setNewTask('');
  }

  function toggle(id) { setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t)); }
  function remove(id) { setTasks(tasks.filter(t => t.id !== id)); }

  const counts = {
    all: tasks.length,
    pending: tasks.filter(t => !t.done).length,
    completed: tasks.filter(t => t.done).length,
  };

  return (
    <div>
      {/* Add task */}
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 12, padding: '16px 20px', marginBottom: 16,
        display: 'flex', gap: 10, alignItems: 'center',
      }}>
        <input
          style={{
            flex: 1, background: 'var(--surface2)', border: '1px solid var(--border)',
            borderRadius: 8, padding: '9px 14px', fontSize: 13.5, fontFamily: 'inherit',
            color: 'var(--text)', outline: 'none',
          }}
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTask()}
          placeholder="Add a new task and press Enter..."
        />
        <select
          value={priority}
          onChange={e => setPriority(e.target.value)}
          style={{
            background: 'var(--surface2)', border: '1px solid var(--border)',
            borderRadius: 8, padding: '9px 12px', fontSize: 12, fontFamily: 'inherit',
            color: 'var(--text)', outline: 'none', cursor: 'pointer',
          }}
        >
          <option value="high">High</option>
          <option value="med">Med</option>
          <option value="low">Low</option>
        </select>
        <button
          onClick={addTask}
          style={{
            background: 'var(--accent)', color: 'white', border: 'none',
            borderRadius: 8, padding: '9px 16px', fontSize: 13, fontWeight: 500,
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'inherit',
          }}
        >
          <Plus size={14} /> Add Task
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {['all', 'pending', 'completed'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              background: filter === f ? 'var(--accent)' : 'transparent',
              color: filter === f ? 'white' : 'var(--muted)',
              border: `1px solid ${filter === f ? 'var(--accent)' : 'var(--border)'}`,
              borderRadius: 20, padding: '5px 14px', fontSize: 12,
              cursor: 'pointer', fontFamily: 'inherit',
            }}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)} ({counts[f]})
          </button>
        ))}
      </div>

      {/* Task list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {filtered.map(t => {
          const ps = PRIORITY_STYLE[t.priority];
          return (
            <div
              key={t.id}
              style={{
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: 10, padding: '12px 16px',
                display: 'flex', alignItems: 'center', gap: 12,
                opacity: t.done ? 0.7 : 1,
              }}
            >
              {/* Checkbox */}
              <div
                onClick={() => toggle(t.id)}
                style={{
                  width: 20, height: 20, borderRadius: 6, flexShrink: 0,
                  background: t.done ? 'var(--green)' : 'transparent',
                  border: `1.5px solid ${t.done ? 'var(--green)' : 'var(--border)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                {t.done && <Check size={11} color="white" strokeWidth={3} />}
              </div>

              {/* Text */}
              <span style={{
                flex: 1, fontSize: 13.5,
                textDecoration: t.done ? 'line-through' : 'none',
                color: t.done ? 'var(--muted)' : 'var(--text)',
              }}>{t.text}</span>

              {/* Due date */}
              {t.dueDate && (
                <span style={{ fontSize: 11, color: 'var(--muted)', flexShrink: 0 }}>{t.dueDate}</span>
              )}

              {/* Priority badge */}
              <span style={{
                background: ps.bg, color: ps.color,
                fontSize: 10, padding: '2px 8px', borderRadius: 5, fontWeight: 500, flexShrink: 0,
              }}>{ps.label}</span>

              {/* Delete */}
              <button
                onClick={() => remove(t.id)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'var(--muted)', padding: '2px', display: 'flex',
                  alignItems: 'center', opacity: 0.5,
                }}
              >
                <X size={14} />
              </button>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div style={{
            textAlign: 'center', color: 'var(--muted)', fontSize: 13,
            padding: '48px 0', background: 'var(--surface)',
            border: '1px solid var(--border)', borderRadius: 10,
          }}>
            {filter === 'completed' ? '✓ No completed tasks yet — get going!' : '🎉 All caught up!'}
          </div>
        )}
      </div>
    </div>
  );
}
