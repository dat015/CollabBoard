import Whiteboard from "./BoardComponents/Whiteboard";
import { SideBar } from "./RoomComponents/SideBar";
import { BottomBar } from "./RoomComponents/BottomBar"; // Import component mới
import { use, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { participantApi } from "../api/participantApi";
import type { Participant } from "../types/ParticipantResponse";

export const RoomArea = () => {
  const { slug } = useParams();
  const [participants, setParticipants] = useState<Participant[]>([]);
  useEffect(() => {
    const fetchParticipants = async () => {
      try {
        const response = await participantApi.getByRoom(slug!);
        setParticipants(response.data);
      } catch (error) {
        console.error("Error fetching participants:", error);
      }
    };
  }, [slug]);
  return (
    <div className="w-full h-screen flex flex-col bg-gray-100 overflow-hidden absolute top-0 left-0">
      <div className="flex-1 flex overflow-hidden">
        <Whiteboard />
        <SideBar participants={participants} />
      </div>
      <BottomBar />
    </div>
  );
};
