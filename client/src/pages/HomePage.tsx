import { motion } from "framer-motion";
import { Bell, ChevronRight, Clock, MapPin } from "lucide-react";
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
            <p className="text-sm font-light opacity-90 mb-1">12월 6일 수요일</p>
            <h1 className="text-2xl font-bold tracking-tight">안녕하세요, 지민님</h1>
          </div>
          <div className="bg-white/20 backdrop-blur-md p-2 rounded-full">
            <Bell size={20} strokeWidth={1.5} />
          </div>
        </div>
      </div>

      <div className="px-6 -mt-8 relative z-30 space-y-8 mb-8">
        
        {/* Next Practice Card */}
        <section>
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-lg font-semibold text-primary">다음 연습</h2>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              전체 일정 <ChevronRight size={12} />
            </span>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-none shadow-soft bg-white overflow-hidden">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <Badge variant="outline" className="rounded-full px-3 py-1 border-primary/20 text-primary bg-primary/5 font-normal">
                    D-2 정기 연습
                  </Badge>
                  <Avatar className="w-8 h-8 border border-white shadow-sm">
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>JM</AvatarFallback>
                  </Avatar>
                </div>
                
                <h3 className="text-xl font-bold mb-2">Performance Rehearsal</h3>
                
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-primary/60" />
                    <span>18:00 - 22:00 (4시간)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-primary/60" />
                    <span>YGX Academy Studio A</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-dashed border-border flex justify-between items-center">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-6 h-6 rounded-full bg-muted border-2 border-white flex items-center justify-center text-[10px] text-muted-foreground">
                        {i}
                      </div>
                    ))}
                    <div className="w-6 h-6 rounded-full bg-primary text-white border-2 border-white flex items-center justify-center text-[8px]">
                      +5
                    </div>
                  </div>
                  <span className="text-xs font-medium text-primary">참석 확인하기</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        {/* Recent Videos */}
        <section>
          <h2 className="text-lg font-semibold text-primary mb-4">최근 비디오</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 no-scrollbar">
            {[1, 2, 3].map((i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex-shrink-0 w-40 group"
              >
                <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-muted mb-3 relative shadow-sm">
                  <img src={danceThumb} alt="Dance" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                  <div className="absolute bottom-2 left-2 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] text-white font-medium">
                    v.0{i}
                  </div>
                </div>
                <h4 className="text-sm font-medium leading-tight">Mega Crew Draft {i}</h4>
                <p className="text-xs text-muted-foreground mt-1">2시간 전</p>
              </motion.div>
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
