using CollabBoard.Domain.Entities.ValueObjects;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace CollabBoard.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class ParticipantSetting : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<ParticipantSettingValues>(
                name: "Settings",
                table: "RoomParticipantAssets",
                type: "jsonb",
                nullable: false,
                defaultValue: "{}");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Settings",
                table: "RoomParticipantAssets");
        }
    }
}
