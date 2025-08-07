import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import Home from "@/pages/home";
import CompanyProfile from "@/pages/corporate/company-profile";
import VisionMission from "@/pages/corporate/vision-mission";
import QualityPolicy from "@/pages/corporate/quality-policy";
import Careers from "@/pages/corporate/careers";
import Activities from "@/pages/activities";
import ProjectsIndex from "@/pages/projects/index";
import OngoingProjects from "@/pages/projects/ongoing";
import CompletedProjects from "@/pages/projects/completed";
import ProjectDetail from "@/pages/projects/detail";
import References from "@/pages/references";
import NewsIndex from "@/pages/news/index";
import NewsDetail from "@/pages/news/detail";
import Contact from "@/pages/contact";
import NotFound from "@/pages/not-found";
import ReferencesAdmin from "@/pages/admin/references-admin";
import { AdminPanel } from "@/pages/admin";
import CMSDashboard from "@/pages/admin/cms-dashboard";
import CMSPages from "@/pages/admin/cms-pages";

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          
          {/* Corporate Routes */}
          <Route path="/kurumsal/sirket-profili" component={CompanyProfile} />
          <Route path="/kurumsal/vizyon-ve-misyon" component={VisionMission} />
          <Route path="/kurumsal/kalite-politikasi" component={QualityPolicy} />
          <Route path="/kurumsal/kariyer" component={Careers} />
          
          {/* Activities */}
          <Route path="/faaliyet-alanlari" component={Activities} />
          
          {/* Projects */}
          <Route path="/projeler" component={ProjectsIndex} />
          <Route path="/projeler/devam-eden-projeler" component={OngoingProjects} />
          <Route path="/projeler/biten-projeler" component={CompletedProjects} />
          <Route path="/proje/:slug" component={ProjectDetail} />
          
          {/* References */}
          <Route path="/referanslar" component={References} />
          
          {/* Admin Routes */}
          <Route path="/admin" component={AdminPanel} />
          <Route path="/admin/referanslar" component={ReferencesAdmin} />
          
          {/* Comprehensive CMS Routes */}
          <Route path="/admin/cms" component={CMSDashboard} />
          <Route path="/admin/cms/pages" component={CMSPages} />
          
          {/* News */}
          <Route path="/haberler" component={NewsIndex} />
          <Route path="/haber/:slug" component={NewsDetail} />
          
          {/* Contact */}
          <Route path="/iletisim" component={Contact} />
          
          {/* Fallback to 404 */}
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
