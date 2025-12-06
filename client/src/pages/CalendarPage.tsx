import { useState } from "react";
import { DayPicker } from "react-day-picker";
import { ko } from "date-fns/locale";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import "react-day-picker/dist/style.css";

const events = [
  { date: new Date(2025, 11, 8), title: "정기 연습", time: "18:00", type: "practice" },
  { date: new Date(2025, 11, 12), title: "프로필 촬영", time: "13:00", type: "event" },
  { date: new Date(2025, 11, 15), title: "안무 피드백 미팅", time: "20:00", type: "meeting" },
];

export default function CalendarPage() {
  const [selected, setSelected] = useState<Date | undefined>(new Date());

  return (
    <div className="pt-12 px-6 min-h-full bg-background">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-light tracking-tight text-primary">Schedule</h1>
        <button className="w-12 h-12 rounded-full bg-[#3A3836] text-white flex items-center justify-center shadow-lg shadow-black/5 hover:bg-black/80 transition-all hover:scale-105">
          <Plus size={24} strokeWidth={1} />
        </button>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#FDFCFB] rounded-[2.5rem] p-6 shadow-soft mb-10"
      >
        <DayPicker
          mode="single"
          selected={selected}
          onSelect={setSelected}
          locale={ko}
          className="mx-auto"
          classNames={{
            head_cell: "text-muted-foreground/60 font-light text-xs w-10 tracking-widest",
            cell: "w-10 h-10 text-center text-sm p-0 relative [&:has([aria-selected])]:bg-transparent",
            day: "h-10 w-10 p-0 font-light aria-selected:opacity-100 rounded-full hover:bg-secondary/50 transition-colors text-foreground/80",
            day_selected: "bg-[#3A3836] text-white hover:bg-[#3A3836] hover:text-white focus:bg-[#3A3836] focus:text-white shadow-md",
            day_today: "text-[#3A3836] font-medium bg-secondary/30",
          }}
        />
      </motion.div>

      <div className="space-y-6 pb-8">
        <h2 className="text-xs font-medium text-muted-foreground/60 mb-6 tracking-widest uppercase">12월 6일 (수)</h2>
        
        {events.map((event, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border-none shadow-sm bg-[#FDFCFB] overflow-hidden rounded-[1.5rem] group hover:bg-white transition-colors">
              <div className="flex">
                <div className={`w-1 ${
                  event.type === 'practice' ? 'bg-stone-400' : 
                  event.type === 'event' ? 'bg-orange-300' : 'bg-amber-200'
                }`} />
                <div className="p-6 flex-1 flex justify-between items-center">
                  <div>
                    <h3 className="font-light text-lg tracking-tight text-foreground/90">{event.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1 font-light tracking-wide">{event.time}</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center group-hover:bg-secondary/60 transition-colors">
                    <ChevronRight size={18} className="text-foreground/40" strokeWidth={1} />
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}

        <div className="p-8 rounded-[2rem] border border-dashed border-border/60 flex items-center justify-center text-muted-foreground/60 text-sm h-32 font-light">
          이 날은 일정이 없습니다
        </div>
      </div>
    </div>
  );
}
