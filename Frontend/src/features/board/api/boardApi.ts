import { api } from "@/lib/api";
import type { CreateRoomRequest, RoomResponse } from "../types/room";

export const boardApi = {
  create: (data: CreateRoomRequest): Promise<RoomResponse> => {
    return api.post<RoomResponse>("/room", data);
  },
  getBySlug: async (slug: string) => {
    return api.get(`/room/slug/${slug}`);
  }
};
