'use client';

import { matchPageRoute } from '@/lib/studio';
import { HashLink, HashRouter, useHashRouter } from './HashRouter';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServicesPage } from './pages/ServicesPage';

function RouteOutlet() {
  const { route } = useHashRouter();
  const matched = matchPageRoute(route.pathname);

  switch (matched.page) {
    case 'home':
      return <HomePage />;
    case 'projects':
      return <ProjectsPage />;
    case 'project-detail':
      return <ProjectDetailPage slug={matched.slug} />;
    case 'services':
      return <ServicesPage section={route.params.section} />;
    case 'about':
      return <AboutPage />;
    case 'contact':
      return <ContactPage key={route.search} queryParams={route.params} />;
    case 'not-found':
      return (
        <section className="bg-[#F3F2EE]">
          <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:px-10 text-center space-y-5">
            <h1 className="font-serif text-[38px] text-[#1F2523]">Page not found</h1>
            <p className="mx-auto max-w-[46ch] text-base leading-relaxed text-[#4F5855]">
              The page you requested does not exist. Return to the home page to explore Nivara Studio.
            </p>
            <div className="pt-2">
              <HashLink
                to="/"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[6px] bg-[#2F4A4A] px-6 text-base font-medium text-[#F3F2EE] transition-colors hover:bg-[#253C3C]"
              >
                Back to home
              </HashLink>
            </div>
          </div>
        </section>
      );
  }
}

export function NivaraApp() {
  return (
    <HashRouter>
      <div className="flex min-h-screen flex-col bg-[#F3F2EE] text-[#1F2523]">
        <SiteHeader />
        <main className="flex-1">
          <RouteOutlet />
        </main>
        <SiteFooter />
      </div>
    </HashRouter>
  );
}
