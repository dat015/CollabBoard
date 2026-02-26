import type { BaseResponse } from "@/types/BaseResponse";
import type { ZodGUID } from "zod";

export interface CreateRoomRequest {
  name: string;
}

export interface Room {
  id: ZodGUID;
  name: string;
  slug: string;
  hostUserId: string;
  isActived: boolean;
  settings: any;
  videoProviderId: string;
  createdAt: Date;
  updatedAt: Date | null;
}

export type RoomResponse = BaseResponse<Room>;