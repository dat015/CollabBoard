using CollabBoard.Domain.Entities.ValueObjects;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text;

namespace CollabBoard.Domain.Entities
{
    public class RoomParticipant
    {
        public Guid Id { get; set; }
        public Guid RoomId { get; set; }
        public string UserId { get; set; }
        public string Role {  get; set; }
        public DateTime JonedAt { get; set; } = DateTime.Now;
        public DateTime? LeftAt { get; set; }
        [Column(TypeName = "jsonb")]
        public ParticipantSettingValues Settings { get; set; } = new ParticipantSettingValues();

        [ForeignKey(nameof(RoomId))]
        public Room? Room { get; set; }
        [ForeignKey(nameof(UserId))]
        public ApplicationUser? User { get; set; }
    }
}
