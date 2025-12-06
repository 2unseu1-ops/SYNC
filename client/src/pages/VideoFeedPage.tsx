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

import { Link } from "wouter";

export default function VideoFeedPage() {
  return (
    <div className="pt-12 px-6 min-h-full bg-background">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-light tracking-tight text-primary">Feed</h1>
        <div className="flex gap-2">
          <button className="text-[10px] font-medium px-4 py-1.5 rounded-full bg-[#3A3836] text-white shadow-sm">All</button>
          <button className="text-[10px] font-medium px-4 py-1.5 rounded-full border border-border/60 text-muted-foreground/80 hover:bg-secondary/50 transition-colors">Practice</button>
          <button className="text-[10px] font-medium px-4 py-1.5 rounded-full border border-border/60 text-muted-foreground/80 hover:bg-secondary/50 transition-colors">Refs</button>
        </div>
      </div>

      <div className="space-y-10 pb-12">
        {videos.map((video, i) => (
          <Link key={video.id} href={`/videos/${video.id}`}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="bg-[#FDFCFB] rounded-[2.5rem] overflow-hidden shadow-soft border border-white cursor-pointer group mb-10"
            >
              {/* Video Header */}
              <div className="p-5 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <Avatar className="w-10 h-10 border border-border/40">
                    <AvatarImage src={`https://i.pravatar.cc/150?u=${video.author}`} />
                    <AvatarFallback className="bg-secondary text-xs">{video.author[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-foreground/90">{video.author}</p>
                    <p className="text-[10px] text-muted-foreground tracking-wide font-light">{video.date}</p>
                  </div>
                </div>
                <button className="text-muted-foreground/40 hover:text-foreground transition-colors">
                  <MoreVertical size={20} strokeWidth={1.5} />
                </button>
              </div>

              {/* Video Content */}
              <div className="relative aspect-[4/5] bg-secondary/20">
                <img src={video.thumb} alt={video.title} className="w-full h-full object-cover opacity-95 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/5 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform duration-300">
                    <Play size={28} className="text-white fill-white ml-1 opacity-90" />
                  </div>
                </div>
              </div>

              {/* Video Footer */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-normal text-xl leading-snug w-3/4 tracking-tight text-foreground/90">{video.title}</h3>
                  <div className="flex gap-4">
                    <Heart size={24} className="text-foreground/40 hover:text-red-400 transition-colors" strokeWidth={1} />
                    <Share2 size={24} className="text-foreground/40 hover:text-foreground transition-colors" strokeWidth={1} />
                  </div>
                </div>
                
                <button className="flex items-center gap-3 text-sm text-muted-foreground/60 hover:text-foreground transition-colors w-full mt-4 bg-secondary/30 p-4 rounded-[1.5rem]">
                  <MessageCircle size={18} strokeWidth={1.5} />
                  <span className="font-light tracking-wide">댓글 {video.comments}개 모두 보기...</span>
                </button>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
