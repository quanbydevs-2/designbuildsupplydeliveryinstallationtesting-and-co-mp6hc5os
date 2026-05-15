'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Map, Wheat, Cow, FileText, Settings, LogOut } from 'lucide-react';

const iconMap: Record<string, any> = { LayoutDashboard, Users, Map, Wheat, Cow, FileText, Settings, LogOut };

const navItems = [
  { href: '/', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/farmer', label: 'Farmers', icon: 'Users' },
  { href: '/landparcel', label: 'Land Parcels', icon: 'Map' },
  { href: '/crop', label: 'Crops', icon: 'Wheat' },
  { href: '/livestock', label: 'Livestock', icon: 'Cow' },
  { href: '/program', label: 'Programs', icon: 'FileText' },
];

export default function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/30 z-40 md:hidden" onClick={onClose} />}
      <aside className={`fixed top-0 left-0 w-[260px] h-screen bg-[var(--card)] border-r border-[var(--border)] z-50 flex flex-col transition-transform ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <div className="p-4 border-b border-[var(--border)] flex items-center gap-3">
          <div className="w-8 h-8 rounded-[10px] bg-[var(--primary)] text-white flex items-center justify-center text-sm font-bold">
            T
          </div>
          <span className="font-bold text-[15px]">Tubod Municipality Agriculture</span>
        </div>
        <nav className="flex-1 p-2 space-y-0.5">
          <p className="px-3 pt-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-[var(--muted-foreground)]">Menu</p>
          {navItems.map(item => {
            const Icon = iconMap[item.icon];
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} onClick={onClose}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium transition-colors ${active ? 'bg-[var(--primary)] text-white' : 'text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]'}`}>
                {Icon && <Icon size={16} />}
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-[var(--border)]">
          <div className="flex items-center gap-2.5 px-2">
            <div className="w-8 h-8 rounded-full bg-[var(--primary)] text-white flex items-center justify-center text-xs font-bold">A</div>
            <div><p className="text-xs font-semibold">Admin User</p><p className="text-[10px] text-[var(--muted-foreground)]">admin@system.com</p></div>
          </div>
        </div>
      </aside>
    </>
  );
}