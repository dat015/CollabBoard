export const BottomBar = () => {
  return (
    <footer className="h-[70px] w-full bg-slate-800 border-t border-slate-700 flex items-center justify-center gap-4 z-50 absolute bottom-[-130px]">
      
      {/* Nút Mic */}
      <button className="w-12 h-12 rounded-full bg-slate-600 hover:bg-slate-500 text-white flex items-center justify-center transition-colors">
        🎙️
      </button>

      {/* Nút Camera */}
      <button className="w-12 h-12 rounded-full bg-slate-600 hover:bg-slate-500 text-white flex items-center justify-center transition-colors">
        📹
      </button>

      {/* Nút Share Screen */}
      <button className="w-12 h-12 rounded-full bg-slate-600 hover:bg-slate-500 text-white flex items-center justify-center transition-colors">
        💻
      </button>

      {/* Nút Chat */}
      <button className="w-12 h-12 rounded-full bg-slate-600 hover:bg-slate-500 text-white flex items-center justify-center transition-colors">
        💬
      </button>

      {/* Rào cản thị giác - Tách nút Rời khỏi ra một chút */}
      <div className="w-[1px] h-8 bg-slate-600 mx-2"></div>

      {/* Nút Rời cuộc họp */}
      <button className="w-12 h-12 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center transition-colors shadow-lg shadow-red-500/30">
        ☎️
      </button>

    </footer>
  );
};