 'use client';
import React, { useState } from 'react';

type Template = {
  id: number;
  name: string;
  bg: string;
  accent: string;
};

// Alag templates per section
const templates: Template[] = [
  { id: 1, name: 'Modern Slate', bg: 'linear-gradient(135deg,#0f172a 0%, #1f2937 100%)', accent: '#06b6d4' },
  { id: 2, name: 'Warm Contrast', bg: 'linear-gradient(135deg,#fff7ed 0%, #fee2b3 100%)', accent: '#ef4444' },
  { id: 3, name: 'Vivid Glass', bg: 'linear-gradient(135deg,#06b6d4 0%, #8b5cf6 100%)', accent: '#ffffff' },
  { id: 4, name: 'Minimal Paper', bg: 'linear-gradient(135deg,#f8fafc 0%, #e2e8f0 100%)', accent: '#0f172a' },
  { id: 5, name: 'Deep Emerald', bg: 'linear-gradient(135deg,#064e3b 0%, #065f46 100%)', accent: '#a3e635' },
];

export default function Page() {
  const sectionTemplates = [1, 2, 3, 4, 5]; // har section ka alag template

  const sectionStyle = (tpl: Template): React.CSSProperties => ({
    background: tpl.bg,
    color: tpl.id === 2 || tpl.id === 4 ? '#0f172a' : '#fff',
    padding: '28px',
    borderRadius: '12px',
    marginBottom: '28px',
    boxShadow: '0 6px 18px rgba(2,6,23,0.3)',
  });

  const buttonStyle = (tpl: Template, variant: 'primary' | 'ghost' | 'accent'): React.CSSProperties => {
    if (variant === 'primary') {
      return {
        background: tpl.accent,
        color: tpl.id === 2 || tpl.id === 4 ? '#fff' : '#041624',
        border: 'none',
        padding: '10px 16px',
        borderRadius: '10px',
        cursor: 'pointer',
        fontWeight: 600,
      };
    }
    if (variant === 'ghost') {
      return {
        background: 'transparent',
        color: tpl.id === 2 || tpl.id === 4 ? '#0f172a' : '#fff',
        border: `2px solid ${tpl.accent}`,
        padding: '8px 14px',
        borderRadius: '999px',
        cursor: 'pointer',
        fontWeight: 600,
      };
    }
    return {
      background: 'linear-gradient(90deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04))',
      color: tpl.accent,
      border: `1px solid rgba(255,255,255,0.12)`,
      padding: '8px 12px',
      borderRadius: '6px',
      cursor: 'pointer',
      fontWeight: 600,
    };
  };

  return (
    <div style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Main Heading */}
      <header style={{ textAlign: 'center', padding: '32px' }}>
        <h1 style={{ fontSize: '38px', fontWeight: 'bold', margin: 0 }}>Welcome to Portfolio of Sabtain Dhudi</h1>
        <h2 style={{ fontSize: '28px', marginTop: '12px', fontWeight: 600 }}>Rescue Trainer 1122</h2>
      </header>

      {/* Home */}
      <section id="home" style={sectionStyle(templates[sectionTemplates[0] - 1])}>
        <h2>Home</h2>
        <p>This is the homepage with a professional layout.</p>
        <button style={buttonStyle(templates[0], 'primary')}>Home Action</button>
      </section>

      {/* About */}
      <section id="about" style={sectionStyle(templates[sectionTemplates[1] - 1])}>
        <h2>About</h2>
        <p>About section styled differently with unique template.</p>
        <button style={buttonStyle(templates[1], 'ghost')}>About Action</button>
      </section>

      {/* Projects */}
      <section id="projects" style={sectionStyle(templates[sectionTemplates[2] - 1])}>
        <h2>Our Projects</h2>
        <p>Showcase of different projects with custom look.</p>
        <button style={buttonStyle(templates[2], 'accent')}>Projects Action</button>
      </section>

      {/* Contact */}
      <section id="contact" style={sectionStyle(templates[sectionTemplates[3] - 1])}>
        <h2>Contact</h2>
        <p>Contact form styled with its own theme.</p>
        <button style={buttonStyle(templates[3], 'primary')}>Contact Action</button>
      </section>

      <footer style={sectionStyle(templates[sectionTemplates[4] - 1])}>
        <h2>Footer</h2>
        <p>Different styled footer with its own template.</p>
        <button style={buttonStyle(templates[4], 'ghost')}>Footer Action</button>
      </footer>
    </div>
  );
}
