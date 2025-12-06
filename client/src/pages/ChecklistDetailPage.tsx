import { motion } from "framer-motion";
import { ArrowLeft, Calendar, User, AlignLeft, Check, Plus, Paperclip } from "lucide-react";
import { Link } from "wouter";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function ChecklistDetailPage() {
  return (
    <div className="min-h-full bg-background pb-24">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 flex items-center gap-4">
        <Link href="/checklist">
          <button className="w-10 h-10 rounded-full border border-border/40 flex items-center justify-center hover:bg-secondary/50 transition-colors">
            <ArrowLeft size={20} strokeWidth={1.5} />
          </button>
        </Link>
        <h1 className="text-lg font-light tracking-tight">Task Details</h1>
      </div>

      <div className="px-6 space-y-8">
        {/* Main Task Card */}
        <div className="bg-[#FDFCFB] rounded-[2.5rem] p-8 shadow-soft border border-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Check size={120} />
          </div>
          
          <div className="relative z-10">
            <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-[10px] font-medium tracking-wide border border-orange-100 mb-6 inline-block">
              Costume
            </span>
            
            <h2 className="text-2xl font-light tracking-tight mb-8 leading-snug">
              의상 사이즈<br/>취합하기
            </h2>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center text-muted-foreground">
                  <User size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-0.5">Assignee</p>
                  <div className="flex items-center gap-2">
                    <Avatar className="w-5 h-5">
                      <AvatarFallback className="text-[10px]">JM</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium">지민</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center text-muted-foreground">
                  <Calendar size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-0.5">Due Date</p>
                  <span className="text-sm font-medium">2023.12.08 (D-2)</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center text-muted-foreground shrink-0">
                  <AlignLeft size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Description</p>
                  <p className="text-sm font-light text-foreground/80 leading-relaxed">
                    상의, 하의 사이즈 및 신발 사이즈까지 포함해서 구글 시트에 기입해주세요. 
                    액세서리 필요하신 분들은 비고란에 적어주세요.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subtasks */}
        <div>
          <h3 className="text-xs font-medium uppercase tracking-widest text-muted-foreground/60 mb-5 pl-2">Subtasks</h3>
          <div className="space-y-3">
            {[
              { text: "구글 시트 생성", done: true },
              { text: "단톡방 공지", done: true },
              { text: "미응답 인원 체크", done: false },
              { text: "주문서 작성", done: false },
            ].map((task, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 p-4 bg-white rounded-[1.5rem] border border-border/20"
              >
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${task.done ? 'bg-[#3A3836] border-[#3A3836]' : 'border-border'}`}>
                  {task.done && <Check size={12} className="text-white" />}
                </div>
                <span className={`text-sm font-light ${task.done ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                  {task.text}
                </span>
              </motion.div>
            ))}
            
            <button className="w-full py-4 rounded-[1.5rem] border border-dashed border-border/60 text-muted-foreground text-sm font-light hover:bg-secondary/20 transition-colors flex items-center justify-center gap-2">
              <Plus size={16} /> Add Subtask
            </button>
          </div>
        </div>

        {/* Attachments */}
        <div>
          <h3 className="text-xs font-medium uppercase tracking-widest text-muted-foreground/60 mb-5 pl-2">Attachments</h3>
          <div className="flex items-center gap-3 p-4 bg-white rounded-[1.5rem] border border-border/20 shadow-sm">
             <div className="w-10 h-10 rounded-xl bg-secondary/40 flex items-center justify-center text-foreground/60">
               <Paperclip size={20} strokeWidth={1.5} />
             </div>
             <div className="flex-1">
               <p className="text-sm font-medium text-foreground/90">Size_Chart_v2.pdf</p>
               <p className="text-[10px] text-muted-foreground">2.4 MB</p>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}
