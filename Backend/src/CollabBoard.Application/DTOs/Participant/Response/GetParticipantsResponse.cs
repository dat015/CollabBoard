using CollabBoard.Domain.Entities.ValueObjects;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text;

namespace CollabBoard.Application.DTOs.Participant.Response
{
    public class GetParticipantsResponse
    {
        public Guid Id { get; set; }
        public Guid RoomId { get; set; }
        public string UserId { get; set; }
        public string Role { get; set; }
        public DateTime JonedAt { get; set; } = DateTime.Now;
        public DateTime? LeftAt { get; set; }
        public string FullName { get; set; }
        public ParticipantSettingValues Settings { get; set; } = new ParticipantSettingValues();

    }
}
