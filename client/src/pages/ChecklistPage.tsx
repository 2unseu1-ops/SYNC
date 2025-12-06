import { motion } from "framer-motion";
import { Check, Plus, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { Task } from "@shared/schema";

async function fetchTasks(): Promise<Task[]> {
  const response = await fetch("/api/tasks");
  if (!response.ok) throw new Error("Failed to fetch tasks");
  return response.json();
}

async function toggleTaskCompletion(id: number, completed: boolean): Promise<Task> {
  const response = await fetch(`/api/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed }),
  });
  if (!response.ok) throw new Error("Failed to update task");
  return response.json();
}

export default function ChecklistPage() {
  const queryClient = useQueryClient();
  
  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ["tasks"],
    queryFn: fetchTasks,
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, completed }: { id: number; completed: boolean }) =>
      toggleTaskCompletion(id, completed),
    onMutate: async ({ id, completed }) => {
      await queryClient.cancelQueries({ queryKey: ["tasks"] });
      const previousTasks = queryClient.getQueryData<Task[]>(["tasks"]);
      queryClient.setQueryData<Task[]>(["tasks"], (old) =>
        old?.map((t) => (t.id === id ? { ...t, completed } : t))
      );
      return { previousTasks };
    },
    onError: (err, variables, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData(["tasks"], context.previousTasks);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  const toggleTask = (id: number, currentCompleted: boolean) => {
    toggleMutation.mutate({ id, completed: !currentCompleted });
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const progress = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  if (isLoading) {
    return (
      <div className="pt-12 px-6 min-h-full bg-background flex items-center justify-center">
        <p className="text-sm text-muted-foreground">로딩 중...</p>
      </div>
    );
  }

  return (
    <div className="pt-12 px-6 min-h-full bg-background">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-light tracking-tight text-primary">Checklist</h1>
          <p className="text-xs text-muted-foreground mt-2 font-light tracking-wide">다음 공연까지 D-14</p>
        </div>
        <div className="w-14 h-14 rounded-full border border-dashed border-primary/30 flex items-center justify-center bg-[#FDFCFB] shadow-sm">
          <span className="text-xs font-medium text-primary tracking-tight">{progress}%</span>
        </div>
      </div>

      <div className="space-y-8 pb-24">
        <div>
          <h2 className="text-xs font-medium text-muted-foreground/60 mb-5 uppercase tracking-widest pl-2">To Do</h2>
          <div className="space-y-4">
            {tasks.filter(t => !t.completed).map((task, i) => (
              <motion.div
                layout
                key={task.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="group bg-[#FDFCFB] p-5 rounded-[1.5rem] shadow-soft border border-white flex items-center gap-5 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                onClick={() => toggleTask(task.id, task.completed)}
                data-testid={`task-item-${task.id}`}
              >
                <div className="w-6 h-6 rounded-full border border-primary/20 group-hover:border-primary/50 transition-colors flex items-center justify-center" data-testid={`checkbox-task-${task.id}`}>
                   {/* Empty circle */}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-normal text-foreground/90 tracking-tight" data-testid={`text-task-${task.id}`}>{task.text}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground font-medium tracking-wide" data-testid={`category-${task.id}`}>{task.category}</span>
                    {task.assigneeName && (
                      <span className="text-[10px] text-muted-foreground/70 font-light" data-testid={`assignee-${task.id}`}>@{task.assigneeName}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-medium text-muted-foreground/60 mb-5 uppercase tracking-widest pl-2">Done</h2>
          <div className="space-y-4">
            {tasks.filter(t => t.completed).map((task, i) => (
              <motion.div
                layout
                key={task.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-secondary/20 p-5 rounded-[1.5rem] border border-transparent flex items-center gap-5 cursor-pointer opacity-60 hover:opacity-100 transition-opacity"
                onClick={() => toggleTask(task.id, task.completed)}
                data-testid={`task-item-${task.id}`}
              >
                <div className="w-6 h-6 rounded-full bg-[#3A3836] flex items-center justify-center" data-testid={`checkbox-task-${task.id}`}>
                   <Check size={12} className="text-white" strokeWidth={3} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-light text-muted-foreground line-through tracking-tight" data-testid={`text-task-${task.id}`}>{task.text}</p>
                  <div className="flex items-center gap-2 mt-2">
                     {task.assigneeName && (
                       <span className="text-[10px] text-muted-foreground/60 font-light" data-testid={`assignee-${task.id}`}>@{task.assigneeName}</span>
                     )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* FAB */}
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="absolute bottom-24 right-6 w-14 h-14 bg-[#3A3836] text-white rounded-full shadow-lg shadow-black/10 flex items-center justify-center z-40 border border-white/10"
      >
        <Plus size={24} strokeWidth={1} />
      </motion.button>
    </div>
  );
}
