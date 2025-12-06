import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import CalendarPage from "./pages/CalendarPage";
import VideoFeedPage from "./pages/VideoFeedPage";
import FileSharePage from "./pages/FileSharePage";
import ChecklistPage from "./pages/ChecklistPage";
import VideoDetailPage from "./pages/VideoDetailPage";
import AttendanceDetailPage from "./pages/AttendanceDetailPage";
import ChecklistDetailPage from "./pages/ChecklistDetailPage";
import FolderDetailPage from "./pages/FolderDetailPage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/calendar" component={CalendarPage} />
        <Route path="/videos" component={VideoFeedPage} />
        <Route path="/videos/:id" component={VideoDetailPage} />
        <Route path="/files" component={FileSharePage} />
        <Route path="/files/:id" component={FolderDetailPage} />
        <Route path="/checklist" component={ChecklistPage} />
        <Route path="/checklist/:id" component={ChecklistDetailPage} />
        <Route path="/attendance/:id" component={AttendanceDetailPage} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster />
      <Router />
    </QueryClientProvider>
  );
}

export default App;
