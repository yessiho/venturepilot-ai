import DashboardStats from "@/components/dashboard/stats";
import QuickActions from "@/components/dashboard/quick-actions";
import RecentProjects from "@/components/dashboard/recent-projects";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold">
          Welcome 👋
        </h2>

        <p className="mt-2 text-muted-foreground">
          Manage your startup projects and generate AI-powered business reports.
        </p>
      </div>

      <DashboardStats />

      <QuickActions />

      <RecentProjects />
    </div>
  );
}