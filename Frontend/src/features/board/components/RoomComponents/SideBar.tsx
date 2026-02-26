import type { Participant } from "../../types/ParticipantResponse";

interface sideBarProps {
  participants: Participant[];
  currentUserId?: string; // để xác định "You"
}

export const SideBar = ({
  participants,
  currentUserId,
}: sideBarProps) => {
  const getInitial = (name: string) => name.charAt(0).toUpperCase();

  return (
    <aside className="w-1/4 h-full bg-slate-800 border-l border-slate-700 flex flex-col">
      {/* header */}
      <div className="p-4 border-b border-slate-700 text-sm text-slate-400">
        Người tham gia ({participants.length})
      </div>

      {/* list */}
      <div className="p-4 flex flex-col gap-4 overflow-y-auto">
        {participants.map((p) => {
          const isYou = p.userId === currentUserId;

          return (
            <div
              key={p.id}
              className={`h-40 rounded-xl border-2 flex items-center justify-center relative
              ${
                isYou
                  ? "bg-slate-700 border-green-400"
                  : "bg-slate-700 border-transparent"
              }`}
            >
              {/* avatar letter */}
              <span className="text-2xl">
                {getInitial(p.fullName)}
              </span>

              {/* name + mic status */}
              <div className="absolute bottom-2 left-2 bg-black/60 px-2 py-1 rounded text-xs">
                {/* mic icon (demo) */}
                <span className="mr-1">
                  {Math.random() > 0.5 ? "🎙️" : "🔇"}
                </span>

                {p.fullName} {isYou && "(You)"}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
};