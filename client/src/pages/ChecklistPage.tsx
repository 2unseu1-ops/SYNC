import { motion } from "framer-motion";
import { Check, Plus, AlertCircle } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const initialTasks = [
  { id: 1, text: "의상 사이즈 취합하기", category: "Costume", completed: false, assignee: "지민" },
  { id: 2, text: "음원 믹싱 파일 업로드", category: "Music", completed: true, assignee: "민지" },
  { id: 3, text: "연습실 대관 예약 (12/10)", category: "Space", completed: false, assignee: "ALL" },
  { id: 4, text: "인트로 대형 수정안 공유", category: "Choreo", completed: false, assignee: "Sarah" },
  { id: 5, text: "회비 입금 확인", category: "Finance", completed: true, assignee: "총무" },
];

export default function ChecklistPage() {
  const [tasks, setTasks] = useState(initialTasks);

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="pt-12 px-6 min-h-full bg-background">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">체크리스트</h1>
          <p className="text-sm text-muted-foreground mt-1">다음 공연까지 D-14</p>
        </div>
        <div className="w-12 h-12 rounded-full border-2 border-dashed border-primary/30 flex items-center justify-center">
          <span className="text-xs font-bold text-primary">60%</span>
        </div>
      </div>

      <div className="space-y-6 pb-24">
        <div>
          <h2 className="text-sm font-bold text-muted-foreground mb-4 uppercase tracking-wider">To Do</h2>
          <div className="space-y-3">
            {tasks.filter(t => !t.completed).map((task, i) => (
              <motion.div
                layout
                key={task.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="group bg-white p-4 rounded-2xl shadow-sm border border-border/20 flex items-center gap-4 cursor-pointer hover:shadow-md transition-all"
                onClick={() => toggleTask(task.id)}
              >
                <div className="w-6 h-6 rounded-full border-2 border-primary/20 group-hover:border-primary transition-colors flex items-center justify-center">
                   {/* Empty circle */}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{task.text}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-secondary text-secondary-foreground font-medium">{task.category}</span>
                    <span className="text-[10px] text-muted-foreground">@{task.assignee}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold text-muted-foreground mb-4 uppercase tracking-wider">Done</h2>
          <div className="space-y-3">
            {tasks.filter(t => t.completed).map((task, i) => (
              <motion.div
                layout
                key={task.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-secondary/30 p-4 rounded-2xl border border-transparent flex items-center gap-4 cursor-pointer opacity-70"
                onClick={() => toggleTask(task.id)}
              >
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                   <Check size={14} className="text-white" strokeWidth={3} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-muted-foreground line-through">{task.text}</p>
                  <div className="flex items-center gap-2 mt-1">
                     <span className="text-[10px] text-muted-foreground">@{task.assignee}</span>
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
        className="absolute bottom-24 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-xl flex items-center justify-center z-40"
      >
        <Plus size={24} />
      </motion.button>
    </div>
  );
}
