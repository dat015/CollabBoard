using CollabBoard.Application.Common.Interfaces;
using CollabBoard.Application.DTOs.Base;
using CollabBoard.Application.DTOs.Participant.Response;
using CollabBoard.Application.DTOs.Room.Request;
using CollabBoard.Application.DTOs.Room.Response;
using CollabBoard.Domain.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CollabBoard.API.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class RoomController : ControllerBase
    {
        private readonly IRoomService _roomService;

        public RoomController(IRoomService roomService)
        {
            _roomService = roomService;
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateRoomRequest request)
        {
            var userId = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;

            if (string.IsNullOrEmpty(userId)) return Unauthorized();

            var room = await _roomService.CreateRoomAsync(userId, request);

            return CreatedAtAction(nameof(GetById), new { id = room.Id }, new BaseResponse<CreateRoomResponse> { Success = true, Message = "Created successfully!", Data = room });
        }
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById([FromRoute] Guid id)
        {
            var room = await _roomService.GetByIdAsync(id);
            return Ok(new BaseResponse<GetRoomResponse> { Data = room });
        }

        [HttpGet("slug/{slug}")]
        public async Task<IActionResult> GetBySlugAsync([FromRoute] string slug)
        {
            var room = await _roomService.GetBySlugAsync(slug);
            return Ok(new BaseResponse<GetRoomResponse> { Data = room });
        }
        [HttpGet("/{roomId}/participants")]
        public async Task<IActionResult> GetParticipantsByRoomAsync([FromRoute] string roomId)
        {
            var participants = await _roomService.GetParticipantsByRoomAsync(roomId);
            return Ok(new BaseResponse<List<GetParticipantsResponse>> { Data = participants!});
        }
    }
}
