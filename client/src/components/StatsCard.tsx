import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: "primary" | "blue" | "green" | "yellow";
  testId: string;
}

export default function StatsCard({ title, value, icon: Icon, color, testId }: StatsCardProps) {
  const colorClasses = {
    primary: "bg-primary",
    blue: "bg-blue-500",
    green: "bg-green-500",
    yellow: "bg-yellow-500",
  };

  return (
    <Card data-testid={`card-${testId}`}>
      <CardContent className="p-6">
        <div className="flex items-center">
          <div className={`w-12 h-12 ${colorClasses[color]} rounded-lg flex items-center justify-center`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div className="ml-4">
            <p className="text-sm text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900" data-testid={`text-${testId}`}>
              {value}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
