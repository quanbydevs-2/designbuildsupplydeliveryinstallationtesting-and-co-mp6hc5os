'use client';
import { Menu, Search, Bell, Sun, Moon } from 'lucide-react';

export default function Header({ onMenuClick, onThemeToggle, dark }: { onMenuClick: () => void; onThemeToggle: () => void; dark: boolean }) {
  return (
    <header className="fixed top-0 left-0 md:left-[260px] right-0 h-14 bg-[var(--card)] border-b border-[var(--border)] flex items-center px-4 gap-3 z-40">
      <button onClick={onMenuClick} className="md:hidden p-1.5 rounded-lg border border-[var(--border)]"><Menu size={18} /></button>
      <div className="relative flex-1 max-w-md">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" />
        <input placeholder="Search..." className="w-full pl-9 pr-3 py-1.5 text-sm border border-[var(--border)] rounded-xl bg-[var(--background)] outline-none focus:border-[var(--primary)] transition" />
      </div>
      <div className="ml-auto flex items-center gap-1">
        <button onClick={onThemeToggle} className="p-2 rounded-lg text-[var(--muted-foreground)] hover:bg-[var(--muted)] transition">
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <button className="relative p-2 rounded-lg text-[var(--muted-foreground)] hover:bg-[var(--muted)] transition">
          <Bell size={16} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--destructive)] rounded-full" />
        </button>
      </div>
    </header>
  );
}