import { Logo } from '@/components/logo';
import {
  Sidebar,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { UserNav } from '@/components/user-nav';
import { AppNav } from './_components/app-nav';
import { LanguageProvider } from '@/context/language-context';
import { cookies } from 'next/headers';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const language = cookies().get('language')?.value || 'en';
  return (
    <LanguageProvider initialLanguage={language}>
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <Logo />
          </SidebarHeader>
          <AppNav />
        </Sidebar>
        <SidebarInset>
          <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:justify-end">
            <SidebarTrigger className="sm:hidden" />
            <UserNav />
          </header>
          <main className="flex-1 p-4 md:p-8">{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </LanguageProvider>
  );
}
