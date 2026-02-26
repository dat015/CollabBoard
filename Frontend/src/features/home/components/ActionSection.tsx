import React, { useState } from "react";
import { Plus, ArrowRight, Keyboard } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import { boardApi } from "@/features/board/api/boardApi";

export const ActionSection = () => {
  const navigate = useNavigate();
  const [joinCode, setJoinCode] = useState("");

  const handleCreateNew = async () => {
    try {
      const response = await boardApi.create({ name: "New Board"});
      navigate(`/room/${response.data.slug}`);
    } catch (error) {
      console.error("Failed to create new board:", error);
    }
  };

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (joinCode.trim()) {
      navigate(`/board/${joinCode.trim()}`);
    }
  };

  return (
    <div className="bg-gradient-to-r from-gray-900 to-slate-800 py-16 px-6 text-white rounded-3xl shadow-xl mx-6 relative overflow-hidden border border-gray-700">
      
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C7D306] opacity-10 rounded-full -mr-20 -mt-20 blur-[100px]"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#C7D306] opacity-5 rounded-full -ml-16 -mb-16 blur-[80px]"></div>

      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
        
        {/* Left: Create Action */}
        <div className="flex-1 space-y-6">
          <h1 className="text-4xl font-bold leading-tight">
            Biến ý tưởng thành hiện thực cùng team của bạn.
          </h1>
          <p className="text-gray-300 text-lg">
            Bảng trắng thời gian thực, không giới hạn không gian sáng tạo.
          </p>
          
          <button
            onClick={handleCreateNew}
            className="group flex items-center gap-3 bg-[#C7D306] text-gray-900 px-8 py-4 rounded-xl font-bold text-lg shadow-[0_0_20px_rgba(199,211,6,0.3)] hover:shadow-[0_0_30px_rgba(199,211,6,0.5)] hover:bg-[#d4e010] hover:scale-105 transition-all duration-300"
          >
            <Plus className="group-hover:rotate-90 transition-transform" strokeWidth={3} />
            Tạo phòng mới
          </button>
        </div>

        <div className="w-full md:w-96 bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-[#C7D306]/30 shadow-2xl">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-[#C7D306]">
            <Keyboard size={20} /> Tham gia phòng
          </h3>
          <form onSubmit={handleJoin} className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Nhập mã phòng (UUID)..."
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-gray-800/50 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C7D306] focus:border-transparent transition-all shadow-inner"
            />
            <button
              type="submit"
              disabled={!joinCode}
              className="w-full bg-[#C7D306] hover:bg-[#d4e010] disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed text-gray-900 py-3 rounded-lg font-bold transition-all flex items-center justify-center gap-2"
            >
              Vào ngay <ArrowRight size={18} strokeWidth={2.5} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};