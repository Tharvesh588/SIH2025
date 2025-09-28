'use client';

import { usePathname } from 'next/navigation';
import {
  AreaChart,
  FlaskConical,
  Languages,
  LayoutDashboard,
  Settings,
  Sprout,
} from 'lucide-react';
import Link from 'next/link';

import {
  SidebarContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';

const navItems = [
  {
    href: '/dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard',
  },
  {
    href: '/soil-analysis',
    icon: FlaskConical,
    label: 'Soil Analysis',
  },
  {
    href: '/crop-recommendation',
    icon: Sprout,
    label: 'Crop Recommendation',
  },
  {
    href: '/market-analysis',
    icon: AreaChart,
    label: 'Market Analysis',
  },
  {
    href: '/voice-query',
    icon: Languages,
    label: 'Voice Query',
  },
  {
    href: '/settings',
    icon: Settings,
    label: 'Settings',
  },
];

export function AppNav() {
  const pathname = usePathname();

  return (
    <SidebarContent>
      <SidebarMenu>
        {navItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href} className="w-full">
              <SidebarMenuButton
                isActive={pathname.startsWith(item.href)}
                className={cn('w-full justify-start')}
                tooltip={item.label}
              >
                <item.icon />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarContent>
  );
}
