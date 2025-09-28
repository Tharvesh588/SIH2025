'use client';

import { usePathname } from 'next/navigation';
import {
  AreaChart,
  FlaskConical,
  Languages,
  LayoutDashboard,
  PlusCircle,
  ScanLine,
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
import { useLanguage } from '@/context/language-context';

export function AppNav() {
  const pathname = usePathname();
  const { translations } = useLanguage();

  const navItems = [
    {
      href: '/dashboard',
      icon: LayoutDashboard,
      label: translations.navigation.dashboard,
    },
    {
      href: '/soil-analysis',
      icon: FlaskConical,
      label: translations.navigation.soilAnalysis,
    },
    {
      href: '/crop-recommendation',
      icon: Sprout,
      label: translations.navigation.cropRecommendation,
    },
    {
      href: '/disease-detection',
      icon: ScanLine,
      label: translations.navigation.diseaseDetection,
    },
    {
      href: '/market-analysis',
      icon: AreaChart,
      label: translations.navigation.marketAnalysis,
    },
    {
      href: '/voice-query',
      icon: Languages,
      label: translations.navigation.voiceQuery,
    },
    {
      href: '/add-channel',
      icon: PlusCircle,
      label: translations.navigation.addChannel,
    },
  ];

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
