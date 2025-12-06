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

  const completedCount = tasks.filter(t => t.completed).length;
  const progress = Math.round((completedCount / tasks.length) * 100);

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
                onClick={() => toggleTask(task.id)}
              >
                <div className="w-6 h-6 rounded-full border border-primary/20 group-hover:border-primary/50 transition-colors flex items-center justify-center">
                   {/* Empty circle */}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-normal text-foreground/90 tracking-tight">{task.text}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground font-medium tracking-wide">{task.category}</span>
                    <span className="text-[10px] text-muted-foreground/70 font-light">@{task.assignee}</span>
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
                onClick={() => toggleTask(task.id)}
              >
                <div className="w-6 h-6 rounded-full bg-[#3A3836] flex items-center justify-center">
                   <Check size={12} className="text-white" strokeWidth={3} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-light text-muted-foreground line-through tracking-tight">{task.text}</p>
                  <div className="flex items-center gap-2 mt-2">
                     <span className="text-[10px] text-muted-foreground/60 font-light">@{task.assignee}</span>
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
