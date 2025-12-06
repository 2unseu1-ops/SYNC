import { motion } from "framer-motion";
import { Folder, MoreHorizontal, FileMusic, Image as ImageIcon, FileText, Download } from "lucide-react";

const folders = [
  { name: "음원 파일 (Music)", items: 12, color: "bg-stone-100 text-stone-600" },
  { name: "안무 시안 (Choreo)", items: 45, color: "bg-orange-50 text-orange-700" },
  { name: "레퍼런스 (Refs)", items: 8, color: "bg-zinc-100 text-zinc-600" },
  { name: "계약서/문서", items: 3, color: "bg-[#F5F5F7] text-gray-600" },
];

const recentFiles = [
  { name: "Final_Mix_v3.mp3", size: "4.2 MB", type: "audio", date: "2023.12.06" },
  { name: "Costume_Guide.pdf", size: "1.8 MB", type: "pdf", date: "2023.12.05" },
  { name: "Stage_Layout.jpg", size: "8.5 MB", type: "image", date: "2023.12.05" },
];

export default function FileSharePage() {
  return (
    <div className="pt-12 px-6 min-h-full bg-background">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-light tracking-tight text-primary">Library</h1>
        <button className="text-xs text-primary/70 font-medium border border-primary/20 px-4 py-1.5 rounded-full hover:bg-primary/5 transition-colors">편집</button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-10">
        <input 
          type="text" 
          placeholder="검색어를 입력하세요..." 
          className="w-full h-14 pl-6 pr-6 rounded-[1.5rem] bg-[#FDFCFB] border border-border/40 shadow-sm text-sm font-light focus:outline-none focus:ring-1 focus:ring-primary/20 placeholder:text-muted-foreground/40"
        />
      </div>

      {/* Folders Grid */}
      <section className="mb-10">
        <h2 className="text-xs font-medium text-muted-foreground/60 mb-6 tracking-widest uppercase">Folders</h2>
        <div className="grid grid-cols-2 gap-5">
          {folders.map((folder, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="bg-[#FDFCFB] p-6 rounded-[2rem] shadow-soft border border-white aspect-square flex flex-col justify-between hover:shadow-md transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <div className="flex justify-between items-start">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${folder.color} bg-opacity-60`}>
                  <Folder size={22} fill="currentColor" className="opacity-80" />
                </div>
                <MoreHorizontal size={20} className="text-muted-foreground/30" />
              </div>
              <div>
                <h3 className="font-normal text-sm mb-1.5 truncate tracking-tight text-foreground/80">{folder.name}</h3>
                <p className="text-[10px] text-muted-foreground font-light tracking-wide">{folder.items} Items</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recent Files */}
      <section className="pb-8">
        <h2 className="text-xs font-medium text-muted-foreground/60 mb-6 tracking-widest uppercase">Recent Files</h2>
        <div className="bg-[#FDFCFB] rounded-[2.5rem] shadow-soft border border-white overflow-hidden p-2">
          {recentFiles.map((file, i) => (
            <div key={i} className="flex items-center p-5 rounded-[1.5rem] hover:bg-secondary/30 transition-colors group cursor-pointer">
              <div className="w-12 h-12 rounded-2xl bg-secondary/40 flex items-center justify-center mr-5 text-foreground/60">
                {file.type === 'audio' && <FileMusic size={22} strokeWidth={1.5} />}
                {file.type === 'image' && <ImageIcon size={22} strokeWidth={1.5} />}
                {file.type === 'pdf' && <FileText size={22} strokeWidth={1.5} />}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium truncate text-foreground/80">{file.name}</h4>
                <p className="text-[10px] text-muted-foreground mt-1 font-light tracking-wide">{file.date} • {file.size}</p>
              </div>
              <button className="w-10 h-10 rounded-full bg-transparent hover:bg-white flex items-center justify-center text-muted-foreground/50 transition-colors">
                <Download size={18} strokeWidth={1.5} />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
