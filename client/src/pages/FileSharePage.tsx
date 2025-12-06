import { motion } from "framer-motion";
import { Folder, MoreHorizontal, FileMusic, Image as ImageIcon, FileText, Download } from "lucide-react";

const folders = [
  { name: "음원 파일 (Music)", items: 12, color: "bg-blue-100 text-blue-600" },
  { name: "안무 시안 (Choreo)", items: 45, color: "bg-orange-100 text-orange-600" },
  { name: "레퍼런스 (Refs)", items: 8, color: "bg-emerald-100 text-emerald-600" },
  { name: "계약서/문서", items: 3, color: "bg-gray-100 text-gray-600" },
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
        <h1 className="text-2xl font-bold">자료실</h1>
        <button className="text-sm text-primary font-medium">편집</button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-8">
        <input 
          type="text" 
          placeholder="파일 검색..." 
          className="w-full h-12 pl-4 pr-4 rounded-2xl bg-white border-none shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary/10"
        />
      </div>

      {/* Folders Grid */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold mb-4">폴더</h2>
        <div className="grid grid-cols-2 gap-4">
          {folders.map((folder, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white p-4 rounded-[1.5rem] shadow-sm border border-border/20 aspect-square flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${folder.color}`}>
                  <Folder size={20} fill="currentColor" className="opacity-80" />
                </div>
                <MoreHorizontal size={20} className="text-muted-foreground/50" />
              </div>
              <div>
                <h3 className="font-medium text-sm mb-1 truncate">{folder.name}</h3>
                <p className="text-xs text-muted-foreground">{folder.items} 항목</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recent Files */}
      <section className="pb-8">
        <h2 className="text-lg font-semibold mb-4">최근 파일</h2>
        <div className="bg-white rounded-[2rem] shadow-soft border border-border/20 overflow-hidden">
          {recentFiles.map((file, i) => (
            <div key={i} className="flex items-center p-4 border-b border-border/40 last:border-none hover:bg-secondary/30 transition-colors group">
              <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center mr-4 text-muted-foreground">
                {file.type === 'audio' && <FileMusic size={20} />}
                {file.type === 'image' && <ImageIcon size={20} />}
                {file.type === 'pdf' && <FileText size={20} />}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium truncate">{file.name}</h4>
                <p className="text-xs text-muted-foreground">{file.date} • {file.size}</p>
              </div>
              <button className="w-8 h-8 rounded-full bg-transparent hover:bg-secondary flex items-center justify-center text-muted-foreground transition-colors">
                <Download size={18} />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
