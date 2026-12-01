import { useState, useEffect } from "react";
import { StoreProvider, useStore } from "./store/useStore";
import { LanguageProvider } from "./providers/LanguageProvider";
import { ToastProvider } from "./components/ui/Toast";
import { AppHeader } from "./components/layout/AppHeader";
import { AppSidebar } from "./components/layout/AppSidebar";
import { AppFooter } from "./components/layout/AppFooter";
import { Dashboard } from "./pages/dashboard";
import { Parametres } from "./pages/Parametres";
import { PrivacyPolicy } from "./pages/PrivacyPolicy";
import { FaqPage } from "./pages/FaqPage";
import { ChangelogPage } from "./pages/ChangelogPage";
import { ContactPage } from "./pages/ContactPage";
import { AskSubDz } from "./components/ai/AskSubDz";
import { AuthScreen } from "./components/auth/AuthScreen";
import { ResetPasswordScreen } from "./components/auth/ResetPasswordScreen";
import { Skeleton } from "./components/ui/Skeleton";
import { usePushNotifications } from "./hooks/usePushNotifications";

// Public informational routes remain accessible even before authentication.
const PATH_TO_PAGE = {
  "/privacy": "privacy",
  "/privacy-policy": "privacy",
  "/faq": "faq",
  "/changelog": "changelog",
  "/contact": "contact",
};

const PAGE_TO_PATH = {
  privacy: "/privacy",
  faq: "/faq",
  changelog: "/changelog",
  contact: "/contact",
};

function pageFromPath(pathname) {
  return PATH_TO_PAGE[pathname] || "dashboard";
}

/**
 * Resolves a public info page component either standalone (signed-out) or embedded in the shell.
 */
function renderPublicInfoPage(page, navigate, embedded = false) {
  const onBack = () => navigate("dashboard");
  switch (page) {
    case "privacy":
      return <PrivacyPolicy embedded={embedded} onBack={onBack} onNavigate={navigate} />;
    case "faq":
      return <FaqPage embedded={embedded} onBack={onBack} onNavigate={navigate} />;
    case "changelog":
      return <ChangelogPage embedded={embedded} onBack={onBack} onNavigate={navigate} />;
    case "contact":
      return <ContactPage embedded={embedded} onBack={onBack} onNavigate={navigate} />;
    default:
      return null;
  }
}

function AppSkeleton() {
  return (
    <div className="flex min-h-screen bg-bg">
      <div className="hidden md:flex flex-col w-[260px] bg-bg-2 border-r border-border-2 p-6 gap-6">
        <div className="flex items-center gap-3">
          <Skeleton className="w-8 h-8 rounded-xl" />
          <Skeleton className="w-24 h-5" />
        </div>
        <div className="flex flex-col gap-2 mt-4">
          <Skeleton className="w-full h-11 rounded-xl" />
          <Skeleton className="w-full h-11 rounded-xl" />
          <Skeleton className="w-full h-11 rounded-xl" />
        </div>
      </div>
      
      <div className="flex-1 flex flex-col min-w-0">
        <div className="h-[72px] border-b border-border-2 flex items-center px-4 md:px-8 justify-between bg-bg-2">
          <Skeleton className="w-32 h-6" />
          <div className="flex items-center gap-4">
            <Skeleton className="w-9 h-9 rounded-xl" />
            <Skeleton className="w-10 h-10 rounded-full" />
          </div>
        </div>
        <div className="flex-1 p-4 md:p-8">
          <div className="grid gap-6 md:grid-cols-[1fr_340px]">
            <Skeleton className="h-[400px] rounded-[14px]" />
            <Skeleton className="h-[400px] rounded-[14px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(() => pageFromPath(window.location.pathname));
  const { user, authLoading } = useStore();

  usePushNotifications();

  // Sync SPA state when the user navigates with browser Back/Forward buttons.
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(pageFromPath(window.location.pathname));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Reset scroll position when switching views so shorter pages don't open at the bottom.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const navigate = (page) => {
    setCurrentPage(page);
    const targetPath = PAGE_TO_PATH[page] || "/";
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, "", targetPath);
    }
  };

  // Render public info pages immediately without waiting for or requiring auth.
  if (PAGE_TO_PATH[currentPage] && !user) {
    return renderPublicInfoPage(currentPage, navigate, false);
  }

  if (authLoading) {
    return <AppSkeleton />;
  }

  const urlParams = new URLSearchParams(window.location.search);
  const mode = urlParams.get('mode');
  const oobCode = urlParams.get('oobCode');

  if (mode === 'resetPassword' && oobCode) {
    return <ResetPasswordScreen oobCode={oobCode} />;
  }

  if (!user) {
    return <AuthScreen onNavigate={navigate} />;
  }

  const infoView = renderPublicInfoPage(currentPage, navigate, true);

  return (
    <>
      <div className="flex flex-col min-h-screen bg-bg">
        {/* Keep sidebar sticky only within the content row so it stops cleanly above AppFooter */}
        <div className="flex flex-1 min-w-0">
          <AppSidebar
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            currentPage={currentPage}
            onNavigate={navigate}
          />
          <div className="flex flex-col flex-1 min-w-0">
            <AppHeader onMenuClick={() => setSidebarOpen((v) => !v)} onNavigate={navigate} />
            {currentPage === "settings" ? (
              <Parametres onNavigate={navigate} />
            ) : infoView ? (
              infoView
            ) : (
              <Dashboard />
            )}
          </div>
        </div>
        {/* Reserve inline-end/bottom space so the floating AskSubDz launcher never covers footer links */}
        <AppFooter onNavigate={navigate} className="pb-24 sm:pb-4 sm:pe-28 md:pe-28" />
      </div>
      <AskSubDz />
    </>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <LanguageProvider>
        <ToastProvider>
          <AppContent />
        </ToastProvider>
      </LanguageProvider>
    </StoreProvider>
  );
}
