import { motion } from "framer-motion";
import { ArrowLeft, Clock, MapPin, CheckCircle2, XCircle, AlertCircle, MoreHorizontal, Edit, Trash, Crown } from "lucide-react";
import { Link } from "wouter";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function AttendanceDetailPage() {
  const members = [
    { name: "지민", status: "present", time: "17:55", isLeader: true },
    { name: "민지", status: "present", time: "18:02", isLeader: false },
    { name: "Sarah", status: "late", time: "18:15", isLeader: false },
    { name: "Jun", status: "absent", time: "-", isLeader: false },
    { name: "Hana", status: "present", time: "17:50", isLeader: false },
    { name: "David", status: "present", time: "18:00", isLeader: false },
  ];

  return (
    <div className="min-h-full bg-background pb-24">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 flex items-center gap-4">
        <Link href="/calendar">
          <button className="w-10 h-10 rounded-full border border-border/40 flex items-center justify-center hover:bg-secondary/50 transition-colors">
            <ArrowLeft size={20} strokeWidth={1.5} />
          </button>
        </Link>
        <h1 className="text-lg font-light tracking-tight">Attendance Check</h1>
      </div>

      <div className="px-6 space-y-8">
        {/* Event Summary */}
        <Card className="bg-[#FDFCFB] border-none shadow-soft rounded-[2rem] p-8">
          <div className="flex justify-between items-start mb-6">
            <span className="px-3 py-1 rounded-full bg-stone-100 text-stone-600 text-[10px] font-medium tracking-wide border border-stone-200">
              정기 연습
            </span>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="text-muted-foreground/40 hover:text-foreground transition-colors p-1">
                  <MoreHorizontal size={20} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-xl border border-border/40 shadow-lg bg-white/90 backdrop-blur-md">
                <DropdownMenuItem className="cursor-pointer gap-2 text-sm font-light py-2">
                  <Edit size={14} /> 일정 수정
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer gap-2 text-sm font-light py-2 text-rose-500 focus:text-rose-500">
                  <Trash size={14} /> 일정 삭제
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          
          <h2 className="text-2xl font-light tracking-tight mb-4">Performance<br/>Rehearsal</h2>
          
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm font-light text-muted-foreground">
              <Clock size={16} />
              <span>2023.12.08 (금) 18:00 - 22:00</span>
            </div>
            <div className="flex items-center gap-3 text-sm font-light text-muted-foreground">
              <MapPin size={16} />
              <span>YGX Academy Studio A</span>
            </div>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-[1.5rem] border border-border/40 text-center">
            <span className="block text-2xl font-light text-emerald-600 mb-1">4</span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Present</span>
          </div>
          <div className="bg-white p-4 rounded-[1.5rem] border border-border/40 text-center">
            <span className="block text-2xl font-light text-amber-500 mb-1">1</span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Late</span>
          </div>
          <div className="bg-white p-4 rounded-[1.5rem] border border-border/40 text-center">
            <span className="block text-2xl font-light text-rose-500 mb-1">1</span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Absent</span>
          </div>
        </div>

        {/* Member List */}
        <div>
          <h3 className="text-xs font-medium uppercase tracking-widest text-muted-foreground/60 mb-6 pl-2">Member List</h3>
          <div className="space-y-3">
            {members.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between p-4 bg-white rounded-[1.5rem] border border-border/20 shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Avatar className="w-10 h-10 border border-border/20">
                      <AvatarFallback className="bg-secondary/30 text-xs">{member.name[0]}</AvatarFallback>
                    </Avatar>
                    {member.isLeader && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#FFD700] rounded-full flex items-center justify-center border border-white shadow-sm">
                        <Crown size={8} className="text-white fill-white" />
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-foreground/90">{member.name}</p>
                      {member.isLeader && (
                        <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-[#FFD700]/10 text-[#B8860B] font-semibold border border-[#FFD700]/20">LEADER</span>
                      )}
                    </div>
                    <p className="text-[10px] text-muted-foreground font-light">
                      {member.status === 'present' ? `Arrived at ${member.time}` : 
                       member.status === 'late' ? `Arrived at ${member.time}` : 'No show'}
                    </p>
                  </div>
                </div>
                
                <div>
                  {member.status === 'present' && <CheckCircle2 size={20} className="text-emerald-500/80" strokeWidth={1.5} />}
                  {member.status === 'late' && <AlertCircle size={20} className="text-amber-500/80" strokeWidth={1.5} />}
                  {member.status === 'absent' && <XCircle size={20} className="text-rose-500/80" strokeWidth={1.5} />}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
