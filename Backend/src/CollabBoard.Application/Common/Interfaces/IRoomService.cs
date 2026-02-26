using CollabBoard.Application.DTOs.Participant.Response;
using CollabBoard.Application.DTOs.Room.Request;
using CollabBoard.Application.DTOs.Room.Response;
using System;
using System.Collections.Generic;
using System.Text;

namespace CollabBoard.Application.Common.Interfaces
{
    public interface IRoomService
    {
        Task<CreateRoomResponse> CreateRoomAsync(string userId, CreateRoomRequest request);
        Task JoinRoomAsync(Guid roomId, string userId);
        Task<bool> ExistsAsync(Guid roomId);
        Task<GetRoomResponse> GetByIdAsync(Guid id);
        Task<GetRoomResponse> GetBySlugAsync(string slug);
        Task<List<GetParticipantsResponse>> GetParticipantsByRoomAsync(string roomId);
    }
}
