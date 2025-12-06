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
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">일정</h1>
        <button className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors">
          <Plus size={20} />
        </button>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[2rem] p-4 shadow-soft mb-8"
      >
        <DayPicker
          mode="single"
          selected={selected}
          onSelect={setSelected}
          locale={ko}
          className="mx-auto"
          classNames={{
            head_cell: "text-muted-foreground font-normal text-xs w-9",
            cell: "w-9 h-9 text-center text-sm p-0 relative [&:has([aria-selected])]:bg-transparent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md",
            day: "h-9 w-9 p-0 font-normal aria-selected:opacity-100 rounded-full hover:bg-secondary transition-colors",
            day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground shadow-md",
            day_today: "text-primary font-bold bg-secondary/50",
          }}
        />
      </motion.div>

      <div className="space-y-4 pb-8">
        <h2 className="text-sm font-medium text-muted-foreground mb-4">12월 6일 (수)</h2>
        
        {events.map((event, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border-none shadow-sm bg-white overflow-hidden">
              <div className="flex">
                <div className={`w-1.5 ${
                  event.type === 'practice' ? 'bg-blue-500' : 
                  event.type === 'event' ? 'bg-purple-500' : 'bg-orange-400'
                }`} />
                <div className="p-4 flex-1 flex justify-between items-center">
                  <div>
                    <h3 className="font-medium text-base">{event.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{event.time}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                    <ChevronRight size={16} className="text-muted-foreground" />
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}

        <div className="p-4 rounded-2xl border border-dashed border-border flex items-center justify-center text-muted-foreground text-sm h-24">
          이 날은 일정이 없습니다
        </div>
      </div>
    </div>
  );
}
