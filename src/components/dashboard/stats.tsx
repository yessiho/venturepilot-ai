import { Card, CardContent } from "@/components/ui/card";

export default function DashboardStats() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold">
            Projects
          </h3>

          <p className="mt-2 text-4xl font-bold">
            0
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold">
            AI Reports
          </h3>

          <p className="mt-2 text-4xl font-bold">
            0
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold">
            Subscription
          </h3>

          <p className="mt-2 text-lg">
            Free Plan
          </p>
        </CardContent>
      </Card>
    </div>
  );
}