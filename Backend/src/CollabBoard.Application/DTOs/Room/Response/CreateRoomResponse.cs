using CollabBoard.Domain.Entities;
using CollabBoard.Domain.Entities.ValueObjects;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text;

namespace CollabBoard.Application.DTOs.Room.Response
{
    public class CreateRoomResponse
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public string Slug { get; set; }
        public string HostUserId { get; set; }
        public bool IsActived { get; set; }
        public SettingValues Settings { get; set; }
        public string VideoProviderId { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.Now;
        public DateTime? UpdatedAt { get; set; }

    }
}
