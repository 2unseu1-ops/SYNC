import { motion } from "framer-motion";
import { ArrowLeft, MessageCircle, Heart, Share2, MoreVertical, Play, Clock, Download } from "lucide-react";
import { Link, useRoute } from "wouter";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import danceThumb from "@assets/generated_images/modern_contemporary_dance_practice_in_black_and_white.png";

export default function VideoDetailPage() {
  const [match, params] = useRoute("/videos/:id");
  const id = params?.id || "1";

  // Mock data
  const comments = [
    { id: 1, user: "Minji", text: "0:45 부분 대형 간격 좀 더 넓혀야 할 것 같아요!", time: "10분 전" },
    { id: 2, user: "Sarah", text: "전체적으로 에너지가 좋아졌어요 👍", time: "1시간 전" },
    { id: 3, user: "Jimin", text: "다음 연습 때 인트로 부분 다시 맞춰봐요.", time: "2시간 전" },
  ];

  return (
    <div className="min-h-full bg-background pb-24">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 flex items-center gap-4 sticky top-0 bg-background/80 backdrop-blur-md z-40">
        <Link href="/videos">
          <button className="w-10 h-10 rounded-full border border-border/40 flex items-center justify-center hover:bg-secondary/50 transition-colors">
            <ArrowLeft size={20} strokeWidth={1.5} />
          </button>
        </Link>
        <h1 className="text-lg font-light tracking-tight">Mega Crew Final Rehearsal</h1>
      </div>

      {/* Video Player Area */}
      <div className="w-full aspect-[9/16] bg-black relative">
        <img src={danceThumb} alt="Video" className="w-full h-full object-cover opacity-90" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 cursor-pointer hover:scale-105 transition-transform">
            <Play size={32} className="text-white fill-white ml-1" />
          </div>
        </div>
        {/* Progress Bar Mockup */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
          <div className="h-full w-1/3 bg-white" />
        </div>
      </div>

      <div className="px-6 mt-8 space-y-8">
        {/* Info */}
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-normal tracking-tight mb-2">Mega Crew Final v.03</h2>
            <div className="flex items-center gap-2 text-sm text-muted-foreground font-light">
              <span>Sarah Kim</span>
              <span>•</span>
              <span>2023.12.05</span>
              <span>•</span>
              <span>조회수 42회</span>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center text-foreground/70 hover:bg-secondary/60 transition-colors">
              <Download size={20} strokeWidth={1.5} />
            </button>
            <button className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center text-foreground/70 hover:bg-secondary/60 transition-colors">
              <Share2 size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Description */}
        <div className="bg-[#FDFCFB] p-5 rounded-[1.5rem] border border-border/40 shadow-sm text-sm font-light leading-relaxed text-foreground/80">
          <p>
            오늘 연습한 메가크루 파트 전체 런입니다.<br/>
            특히 2절 후렴구 대형 이동 시 타이밍 주의해주세요.<br/>
            피드백 댓글로 남겨주세요!
          </p>
        </div>

        {/* Comments Section */}
        <div>
          <h3 className="text-sm font-medium uppercase tracking-widest text-muted-foreground/60 mb-6">Comments (12)</h3>
          
          <div className="space-y-6">
            {comments.map((comment) => (
              <motion.div 
                key={comment.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-4"
              >
                <Avatar className="w-8 h-8 border border-border/40 mt-1">
                  <AvatarImage src={`https://i.pravatar.cc/150?u=${comment.user}`} />
                  <AvatarFallback>{comment.user[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="text-sm font-medium">{comment.user}</span>
                    <span className="text-[10px] text-muted-foreground font-light">{comment.time}</span>
                  </div>
                  <p className="text-sm font-light text-foreground/80 leading-snug">{comment.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Comment Input */}
          <div className="mt-8 flex gap-3">
            <Avatar className="w-8 h-8 border border-border/40">
              <AvatarFallback>Me</AvatarFallback>
            </Avatar>
            <div className="flex-1 relative">
              <input 
                type="text" 
                placeholder="댓글을 입력하세요..." 
                className="w-full bg-[#FDFCFB] border border-border/40 rounded-full py-2 px-4 text-sm font-light focus:outline-none focus:border-primary/30"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-primary rounded-full text-white">
                <ArrowLeft size={12} className="rotate-180" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
