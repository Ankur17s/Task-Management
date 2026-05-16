import { motion } from "framer-motion";
import { useTaskStore } from "../store/useTaskStore";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, CircleDashed, LayoutTemplate } from "lucide-react";

export function TaskStats() {
  const tasks = useTaskStore((state) => state.tasks);

  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "completed").length;
  const pending = total - completed;
  
  const completionPercentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  const stats = [
    {
      title: "Total Tasks",
      value: total,
      icon: LayoutTemplate,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Pending",
      value: pending,
      icon: CircleDashed,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
    {
      title: "Completed",
      value: completed,
      icon: CheckCircle2,
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {stats.map((stat, index) => (
        <Card key={stat.title} className="overflow-hidden border shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </p>
                <div className="flex items-baseline gap-2">
                  <motion.h2 
                    className="text-3xl font-bold tracking-tight"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                    key={stat.value} // Animate on change
                  >
                    {stat.value}
                  </motion.h2>
                </div>
              </div>
              <div className={`h-12 w-12 rounded-full flex items-center justify-center ${stat.bg} ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </div>
            
            {stat.title === "Completed" && total > 0 && (
              <div className="mt-4">
                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-green-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${completionPercentage}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1.5 text-right">{completionPercentage}% done</p>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
