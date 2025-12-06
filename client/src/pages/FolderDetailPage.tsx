import { motion } from "framer-motion";
import { ArrowLeft, Search, MoreVertical, FileMusic, Image as ImageIcon, FileText, Download, Grid, List as ListIcon } from "lucide-react";
import { Link } from "wouter";

export default function FolderDetailPage() {
  const files = [
    { name: "Demo_v1.mp3", size: "3.2 MB", type: "audio", date: "2023.12.01" },
    { name: "Demo_v2_Final.mp3", size: "3.5 MB", type: "audio", date: "2023.12.03" },
    { name: "Reference_Beat.mp3", size: "5.1 MB", type: "audio", date: "2023.11.28" },
    { name: "Sound_Effect_Pack.zip", size: "12.8 MB", type: "zip", date: "2023.11.25" },
    { name: "Intro_Cut.mp3", size: "1.2 MB", type: "audio", date: "2023.12.04" },
  ];

  return (
    <div className="min-h-full bg-background pb-24">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-md z-40">
        <div className="flex items-center gap-4">
          <Link href="/files">
            <button className="w-10 h-10 rounded-full border border-border/40 flex items-center justify-center hover:bg-secondary/50 transition-colors">
              <ArrowLeft size={20} strokeWidth={1.5} />
            </button>
          </Link>
          <h1 className="text-lg font-light tracking-tight">음원 파일 (Music)</h1>
        </div>
        <button className="text-muted-foreground/60 hover:text-foreground">
          <MoreVertical size={20} />
        </button>
      </div>

      <div className="px-6">
        {/* Controls */}
        <div className="flex gap-3 mb-8">
          <div className="flex-1 relative">
            <input 
              type="text" 
              placeholder="Search in folder..." 
              className="w-full h-12 pl-10 pr-4 rounded-[1.2rem] bg-[#FDFCFB] border border-border/40 shadow-sm text-sm font-light focus:outline-none focus:ring-1 focus:ring-primary/20"
            />
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          </div>
          <button className="w-12 h-12 rounded-[1.2rem] bg-[#FDFCFB] border border-border/40 flex items-center justify-center text-muted-foreground shadow-sm">
            <Grid size={18} />
          </button>
        </div>

        {/* File List */}
        <div className="space-y-3">
          {files.map((file, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center p-4 bg-[#FDFCFB] rounded-[1.5rem] border border-white shadow-soft hover:shadow-md transition-all duration-300 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-stone-100 flex items-center justify-center mr-4 text-stone-600 shrink-0">
                {file.type === 'audio' ? <FileMusic size={22} strokeWidth={1.5} /> : <FileText size={22} strokeWidth={1.5} />}
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium truncate text-foreground/90">{file.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground font-medium">{file.type.toUpperCase()}</span>
                  <span className="text-[10px] text-muted-foreground font-light tracking-wide">{file.size}</span>
                </div>
              </div>
              
              <button className="w-10 h-10 rounded-full bg-transparent hover:bg-secondary/50 flex items-center justify-center text-muted-foreground/40 hover:text-foreground transition-colors">
                <Download size={18} strokeWidth={1.5} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
