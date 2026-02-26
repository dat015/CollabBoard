import { MoreHorizontal } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { formatDistanceToNow } from "date-fns";
import { vi } from "date-fns/locale";

const BoardCard = ({ board }: { board: any }) => {
  const navigate = useNavigate(); // Nhớ import useNavigate

  return (
    <div 
      onClick={() => navigate(`/board/${board.id}`)}
      className="group bg-white border border-gray-200 rounded-xl p-5 cursor-pointer hover:shadow-lg hover:border-blue-300 transition-all duration-200 flex flex-col justify-between h-40"
    >
      <div className="flex justify-between items-start">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg flex items-center justify-center text-xl">
          🎨
        </div>
        <button className="text-gray-400 hover:text-gray-600 p-1 rounded-md hover:bg-gray-100">
          <MoreHorizontal size={20} />
        </button>
      </div>
      
      <div>
        <h3 className="font-semibold text-gray-800 truncate group-hover:text-blue-600 transition-colors">
          {board.title}
        </h3>
        <p className="text-xs text-gray-500 mt-2">
          Cập nhật {formatDistanceToNow(board.updatedAt, { addSuffix: true, locale: vi })}
        </p>
      </div>
    </div>
  );
};

export default BoardCard;