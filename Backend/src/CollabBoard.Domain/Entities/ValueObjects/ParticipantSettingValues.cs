using System;
using System.Collections.Generic;
using System.Text;

namespace CollabBoard.Domain.Entities.ValueObjects
{
    public class ParticipantSettingValues
    {
        public bool IsAudioMuted { get; set; } = false;
        public bool IsVideoMuted { get; set; } = false;
        public bool IsDrawingEnabled { get; set; } = true;
    }
}
