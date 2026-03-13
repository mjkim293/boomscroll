import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { WikiProvider } from "@/contexts/WikiContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { useTrash } from "@/hooks/useTrash";
import { NicknameScreen, getNickname } from "@/components/NicknameScreen";
import Index from "./pages/Index.tsx";
import TrashPage from "./pages/Trash.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

function AppRoutes() {
  const { trash, restoreFromTrash, clearTrash } = useTrash();

  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route
        path="/trash"
        element={
          <TrashPage
            trash={trash}
            onRestore={restoreFromTrash}
            onClear={clearTrash}
          />
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => {
  const [nickname, setNickname] = useState<string | null>(getNickname);

  if (!nickname) {
    return (
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <NicknameScreen onComplete={(name) => setNickname(name)} />
        </TooltipProvider>
      </QueryClientProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LanguageProvider>
          <WikiProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
          </WikiProvider>
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
