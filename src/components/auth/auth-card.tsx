import { Card, CardContent } from "@/components/ui/card";
import { ReactNode } from "react";

interface AuthCardProps {
  title: string;
  description: string;
  children: ReactNode;
}

export default function AuthCard({
  title,
  description,
  children,
}: AuthCardProps) {
  return (
    <Card className="border-border/50 shadow-xl">
      <CardContent className="space-y-6 p-8">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold">{title}</h1>

          <p className="text-muted-foreground">
            {description}
          </p>
        </div>

        {children}
      </CardContent>
    </Card>
  );
}