import { motion } from "framer-motion";
import { Bell, ChevronRight, Clock, MapPin } from "lucide-react";
import { Link } from "wouter";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import abstractBg from "@assets/generated_images/minimalist_abstract_fluid_shapes_in_soft_neutral_tones.png";
import danceThumb from "@assets/generated_images/modern_contemporary_dance_practice_in_black_and_white.png";

export default function HomePage() {
  return (
    <div className="min-h-full bg-background">
      {/* Header Section */}
      <div className="relative h-48 w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-transparent z-10" />
        <img 
          src={abstractBg} 
          alt="Background" 
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute top-12 left-6 right-6 z-20 flex justify-between items-center text-white">
          <div>
            <p className="text-sm font-light opacity-90 mb-1 tracking-wide">12월 6일 수요일</p>
            <h1 className="text-3xl font-light tracking-tight text-white/90">안녕하세요, <br/><span className="font-medium text-white">지민님</span></h1>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-full border border-white/10">
            <Bell size={20} strokeWidth={1} className="text-white" />
          </div>
        </div>
      </div>

      <div className="px-6 -mt-12 relative z-30 space-y-10 mb-8">
        
        {/* Next Practice Card */}
        <section>
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-sm font-medium text-foreground/60 tracking-widest uppercase">Next Schedule</h2>
            <Link href="/calendar">
              <span className="text-xs text-muted-foreground flex items-center gap-1 font-light cursor-pointer hover:text-primary transition-colors">
                전체 일정 <ChevronRight size={12} />
              </span>
            </Link>
          </div>
          
          <Link href="/attendance/1">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="cursor-pointer group"
            >
              <Card className="border-none shadow-soft bg-[#FDFCFB] overflow-hidden rounded-[2rem] transition-transform duration-300 group-hover:scale-[1.02]">
                <CardContent className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <Badge variant="outline" className="rounded-full px-4 py-1.5 border-primary/10 text-primary bg-primary/5 font-light tracking-wide text-xs">
                      D-2 정기 연습
                    </Badge>
                    <Avatar className="w-10 h-10 border-2 border-white shadow-sm">
                      <AvatarImage src="https://github.com/shadcn.png" />
                      <AvatarFallback>JM</AvatarFallback>
                    </Avatar>
                  </div>
                  
                  <h3 className="text-2xl font-light mb-3 tracking-tight">Performance<br/>Rehearsal</h3>
                  
                  <div className="space-y-3 text-sm text-muted-foreground font-light">
                    <div className="flex items-center gap-3">
                      <Clock size={16} className="text-primary/40" strokeWidth={1.5} />
                      <span className="tracking-wide">18:00 - 22:00 (4시간)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin size={16} className="text-primary/40" strokeWidth={1.5} />
                      <span className="tracking-wide">YGX Academy Studio A</span>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-dashed border-border flex justify-between items-center">
                    <div className="flex -space-x-3">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="w-8 h-8 rounded-full bg-muted border-2 border-white flex items-center justify-center text-[10px] text-muted-foreground">
                          {i}
                        </div>
                      ))}
                      <div className="w-8 h-8 rounded-full bg-[#3A3836] text-white border-2 border-white flex items-center justify-center text-[10px] font-light">
                        +5
                      </div>
                    </div>
                    <span className="text-xs font-light text-primary/80 tracking-wide border-b border-primary/20 pb-0.5">참석 확인하기</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </Link>
        </section>

        {/* Recent Videos */}
        <section>
          <h2 className="text-sm font-medium text-foreground/60 tracking-widest uppercase mb-6">Recent Videos</h2>
          <div className="flex gap-6 overflow-x-auto pb-4 -mx-6 px-6 no-scrollbar">
            {[1, 2, 3].map((i) => (
              <Link key={i} href={`/videos/${i}`}>
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex-shrink-0 w-48 group cursor-pointer"
                >
                  <div className="aspect-[3/4] rounded-[1.5rem] overflow-hidden bg-muted mb-4 relative shadow-sm">
                    <img src={danceThumb} alt="Dance" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 grayscale-[0.2]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60" />
                    <div className="absolute bottom-3 left-3 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] text-white font-light border border-white/10">
                      v.0{i}
                    </div>
                  </div>
                  <h4 className="text-base font-light leading-tight tracking-tight">Mega Crew Draft {i}</h4>
                  <p className="text-xs text-muted-foreground mt-1.5 font-light">2시간 전</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </section>

        {/* Quick Tasks */}
        <section className="pb-8">
          <h2 className="text-lg font-semibold text-primary mb-4">체크리스트</h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-white shadow-sm border border-border/40">
              <div className="w-5 h-5 rounded-full border-2 border-primary/20" />
              <span className="text-sm text-foreground/80">의상 사이즈 취합하기</span>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-white shadow-sm border border-border/40 opacity-60">
              <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>
              <span className="text-sm text-foreground/80 line-through">음원 믹싱 파일 업로드</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
