import { motion } from "framer-motion";
import { MessageCircle, Heart, Share2, MoreVertical, Play } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import danceThumb from "@assets/generated_images/modern_contemporary_dance_practice_in_black_and_white.png";
import urbanThumb from "@assets/generated_images/urban_dance_crew_posing_minimal_style.png";

const videos = [
  { id: 1, title: "Mega Crew Final Rehearsal", author: "Sarah Kim", date: "2023.12.05", thumb: danceThumb, comments: 12 },
  { id: 2, title: "Section B - Detail Check", author: "Minji Lee", date: "2023.12.04", thumb: urbanThumb, comments: 5 },
  { id: 3, title: "Intro Formation v3", author: "Jimin Park", date: "2023.12.01", thumb: danceThumb, comments: 24 },
];

export default function VideoFeedPage() {
  return (
    <div className="pt-12 px-6 min-h-full bg-background">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">비디오 피드</h1>
        <div className="flex gap-2">
          <button className="text-xs font-medium px-3 py-1.5 rounded-full bg-primary text-white">전체</button>
          <button className="text-xs font-medium px-3 py-1.5 rounded-full bg-secondary text-muted-foreground">연습</button>
          <button className="text-xs font-medium px-3 py-1.5 rounded-full bg-secondary text-muted-foreground">레퍼런스</button>
        </div>
      </div>

      <div className="space-y-8 pb-8">
        {videos.map((video, i) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-[2rem] overflow-hidden shadow-soft border border-border/20"
          >
            {/* Video Header */}
            <div className="p-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <Avatar className="w-9 h-9 border border-border">
                  <AvatarImage src={`https://i.pravatar.cc/150?u=${video.author}`} />
                  <AvatarFallback>{video.author[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{video.author}</p>
                  <p className="text-xs text-muted-foreground">{video.date}</p>
                </div>
              </div>
              <button className="text-muted-foreground">
                <MoreVertical size={20} />
              </button>
            </div>

            {/* Video Content */}
            <div className="relative aspect-[4/5] bg-muted">
              <img src={video.thumb} alt={video.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/40">
                  <Play size={24} className="text-white fill-white ml-1" />
                </div>
              </div>
            </div>

            {/* Video Footer */}
            <div className="p-5">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-lg leading-tight w-3/4">{video.title}</h3>
                <div className="flex gap-3">
                  <Heart size={22} className="text-muted-foreground hover:text-red-500 transition-colors" strokeWidth={1.5} />
                  <Share2 size={22} className="text-muted-foreground" strokeWidth={1.5} />
                </div>
              </div>
              
              <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors w-full mt-2 bg-secondary/50 p-3 rounded-xl">
                <MessageCircle size={16} />
                <span>댓글 {video.comments}개 모두 보기...</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
