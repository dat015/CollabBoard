import React from "react";
import { Clock, MoreHorizontal } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { vi } from "date-fns/locale";
import BoardCard from "./BoardCard";

// Mock Data
const MOCK_BOARDS = [
  { id: "board-1", title: "Brainstorming Tuần 4", updatedAt: new Date(Date.now() - 1000 * 60 * 30) },
  { id: "board-2", title: "Sơ đồ kiến trúc System", updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24) },
  { id: "board-3", title: "Retrospective Sprint 12", updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5) },
];

export const RecentBoards = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <Clock className="text-blue-600" /> Gần đây
      </h2>

      {MOCK_BOARDS.length === 0 ? (
        <div className="text-center py-20 text-gray-400 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
          Chưa có bảng nào. Hãy tạo bảng đầu tiên!
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_BOARDS.map((board) => (
            <BoardCard key={board.id} board={board} />
          ))}
        </div>
      )}
    </div>
  );
};