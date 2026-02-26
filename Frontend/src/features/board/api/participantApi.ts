import { api } from "@/lib/api";
import type { ParticipantResponse } from "../types/ParticipantResponse";

export const participantApi = {
  getByRoom: (roomId: string): Promise<ParticipantResponse> => {
    return api.get<ParticipantResponse>(`/room/${roomId}/participants`);
  },
};
