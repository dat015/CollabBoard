import type { BaseResponse } from "@/types/BaseResponse";

export interface Participant {
  id: string;
  roomId: string;
  userId: string;
  role: string;
  joinedAt: string;
  leftAt?: string | null;
  fullName: string;
}

export type ParticipantResponse = BaseResponse<Participant[]>;