import React from 'react';

const CARDS = [
  {
    icon: '🔑', bg: '#eef1fd', border: '#c5d0f7', title: 'Password Safety',
    desc: 'Strong passwords are your first line of defense against unauthorized access to your accounts.',
    tips: [
      'Use 12+ characters with uppercase, numbers, and symbols',
      'Never reuse passwords across different sites',
      'Enable two-factor authentication (2FA) everywhere',
      'Use a password manager like Bitwarden or 1Password',
      'Change passwords immediately if a breach is detected',
    ],
  },
  {
    icon: '🎣', bg: '#fef3e2', border: '#f5c897', title: 'Phishing Awareness',
    desc: 'Phishing attacks trick users into revealing credentials through fake emails, sites, or messages.',
    tips: [
      'Always check the sender\'s email address carefully',
      'Look for HTTPS and a valid certificate in the URL',
      'Never enter credentials from a link in an email',
      'When in doubt, navigate directly to the website',
      'Report suspicious emails to your IT/admin team',
    ],
  },
  {
    icon: '🌐', bg: '#e8f5ee', border: '#9fd4b8', title: 'Safe Browsing',
    desc: 'Your browser is a gateway to the internet — and to attackers. Protect it accordingly.',
    tips: [
      'Keep your browser and all extensions updated',
      'Avoid public WiFi for sensitive transactions',
      'Use a VPN on untrusted networks',
      'Clear cookies and cache regularly',
      'Install uBlock Origin to block malicious ads',
    ],
  },
  {
    icon: '📱', bg: '#fdecea', border: '#f5b8b4', title: 'Device Security',
    desc: 'Physical and software security work together. A stolen unlocked device is a data breach.',
    tips: [
      'Lock your device with a strong PIN or biometric',
      'Enable remote wipe capabilities for mobile devices',
      'Keep your OS and apps always up to date',
      'Encrypt sensitive files and storage drives',
      'Don\'t leave devices unattended in public places',
    ],
  },
  {
    icon: '🔒', bg: '#f3eeff', border: '#c9b8f5', title: 'Data Privacy',
    desc: 'Your personal data has real value — treat it like cash. Be selective about what you share.',
    tips: [
      'Read app permissions carefully before granting',
      'Limit location access to only essential apps',
      'Use private browsing for sensitive searches',
      'Regularly audit connected third-party app permissions',
      'Avoid oversharing personal info on social media',
    ],
  },
  {
    icon: '⚠️', bg: '#fef3e2', border: '#f5c897', title: 'Social Engineering',
    desc: 'Attackers exploit human psychology, not just software vulnerabilities. Stay skeptical.',
    tips: [
      'Be suspicious of urgent or threatening messages',
      'Always verify identity before sharing sensitive info',
      'Don\'t overshare your schedule or location online',
      'Legitimate organizations never ask for passwords',
      'Report social engineering attempts immediately',
    ],
  },
];

export default function CyberSecurity() {
  return (
    <div>
      {/* Info banner */}
      <div style={{
        background: '#eef1fd', border: '1px solid #c5d0f7',
        borderRadius: 10, padding: '12px 16px', marginBottom: 20,
        display: 'flex', gap: 10, alignItems: 'center', fontSize: 13, color: '#2d5be3',
      }}>
        <span style={{ fontSize: 18 }}>🛡️</span>
        <div>
          <strong>Cyber Awareness Corner</strong> — Stay informed, stay protected.
          <span style={{ color: '#5577e8', marginLeft: 4 }}>Based on OWASP & NIST guidelines.</span>
        </div>
      </div>

      {/* Cards grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {CARDS.map((c, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 12, padding: 20,
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: 10,
              background: c.bg, border: `1px solid ${c.border}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20, marginBottom: 14,
            }}>{c.icon}</div>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>{c.title}</div>
            <div style={{ fontSize: 12.5, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 12 }}>{c.desc}</div>
            <div style={{ height: 1, background: 'var(--border)', marginBottom: 10 }} />
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 5 }}>
              {c.tips.map((tip, j) => (
                <li key={j} style={{ fontSize: 12, color: 'var(--muted)', paddingLeft: 14, position: 'relative', lineHeight: 1.5 }}>
                  <span style={{ position: 'absolute', left: 0, color: 'var(--accent)', fontWeight: 600 }}>→</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
