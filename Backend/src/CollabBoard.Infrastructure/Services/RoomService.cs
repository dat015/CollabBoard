using CollabBoard.Application.Common.Exceptions;
using CollabBoard.Application.Common.Helpers;
using CollabBoard.Application.Common.Interfaces;
using CollabBoard.Application.DTOs.Participant.Response;
using CollabBoard.Application.DTOs.Room.Request;
using CollabBoard.Application.DTOs.Room.Response;
using CollabBoard.Domain.Entities;
using CollabBoard.Domain.Entities.ValueObjects;
using CollabBoard.Infrastructure.Persistence;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace CollabBoard.Infrastructure.Services
{
    public class RoomService : IRoomService
    {
        private readonly AppDbContext _context;
        public RoomService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<bool> ExistsAsync(Guid roomId)
        {
            return await _context.Rooms.AsNoTracking().AnyAsync(r => r.Id == roomId);
        }

        public async Task<CreateRoomResponse> CreateRoomAsync(string userId, CreateRoomRequest request)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();
            try
            {
                var roomId = Guid.NewGuid();
                var room = new Room
                {
                    Id = roomId,
                    Name = request.Name ?? $"Bảng của {userId}",
                    HostUserId = userId,
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow,
                    IsActived = true,
                    Slug = SlugHelper.GenerateSlug(request.Name ?? $"Bảng của {userId}"),
                    Settings = new SettingValues(),
                    VideoProviderId = ""
                };
                await _context.Rooms.AddAsync(room);

                var participant = new RoomParticipant
                {
                    Id = Guid.NewGuid(),
                    RoomId = roomId,
                    UserId = userId,
                    Role = "Owner",
                    JonedAt = DateTime.UtcNow
                };

                await _context.RoomParticipantAssets.AddAsync(participant);

                await _context.SaveChangesAsync();
                await transaction.CommitAsync();

                return new CreateRoomResponse
                {
                    Id = room.Id,
                    Name = room.Name,
                    HostUserId = room.HostUserId,
                    IsActived = room.IsActived,
                    Settings = room.Settings,
                    VideoProviderId = room.VideoProviderId,
                    CreatedAt = room.CreatedAt,
                    UpdatedAt = room.UpdatedAt,
                    Slug = room.Slug
                };
            }
            catch
            {
                await transaction.RollbackAsync();
                throw;
            }
        }
        public async Task JoinRoomAsync(Guid roomId, string userId)
        {

            var roomExists = await ExistsAsync(roomId);
            if (!roomExists)
            {
                throw new NotFoundException(nameof(Room), roomId);
            }

            var userExists = await _context.Users
                .AsNoTracking()
                .AnyAsync(u => u.Id == userId);
            if (!userExists)
            {
                throw new NotFoundException(nameof(ApplicationUser), userId);
            }

            var isAlreadyMember = await _context.RoomParticipantAssets
                .AnyAsync(rp => rp.RoomId == roomId && rp.UserId == userId && rp.LeftAt == null);

            if (isAlreadyMember) return;

            var roomParticipant = new RoomParticipant
            {
                Id = Guid.NewGuid(),
                RoomId = roomId,
                UserId = userId,
                Role = "Member",
                JonedAt = DateTime.UtcNow
            };

            await _context.RoomParticipantAssets.AddAsync(roomParticipant);
            await _context.SaveChangesAsync();
        }

        public async Task<GetRoomResponse> GetByIdAsync(Guid id)
        {
            var room = await _context.Rooms
                .AsNoTracking()
                .FirstOrDefaultAsync(r => r.Id == id);
            return room == null ? throw new NotFoundException(nameof(Room), id) : new GetRoomResponse
            {
                Id = room.Id,
                Name = room.Name,
                HostUserId = room.HostUserId,
                IsActived = room.IsActived,
                Settings = room.Settings,
                VideoProviderId = room.VideoProviderId,
                CreatedAt = room.CreatedAt,
                UpdatedAt = room.UpdatedAt
            };
        }
        public async Task<GetRoomResponse> GetBySlugAsync(string slug)
        {
            var room = _context.Rooms.AsNoTracking().FirstOrDefault(r => r.Slug == slug);
            return room == null ? throw new NotFoundException(nameof(Room), slug) : new GetRoomResponse
            {
                Id = room.Id,
                Name = room.Name,
                HostUserId = room.HostUserId,
                IsActived = room.IsActived,
                Settings = room.Settings,
                VideoProviderId = room.VideoProviderId,
                CreatedAt = room.CreatedAt,
                UpdatedAt = room.UpdatedAt
            };
        }
        public async Task<List<GetParticipantsResponse>> GetParticipantsByRoomAsync(string roomId)
        {
            var participants = await _context.RoomParticipantAssets
                .AsNoTracking()
                .Where(rp => rp.RoomId.ToString() == roomId && rp.LeftAt == null)
                .Include(u => u.User)
                .Select(rp => new GetParticipantsResponse
                {
                    UserId = rp.UserId,
                    Role = rp.Role,
                    JonedAt = rp.JonedAt,
                    RoomId = rp.RoomId,
                    FullName = rp.User!.DisplayName ?? "User",
                    Settings = rp.Settings
                })
                .ToListAsync();
            return participants;
        }
    }
}
