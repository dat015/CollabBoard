using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace CollabBoard.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class AddUserIdForRoomParticipant : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "UserId",
                table: "RoomParticipantAssets",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.CreateIndex(
                name: "IX_RoomParticipantAssets_UserId",
                table: "RoomParticipantAssets",
                column: "UserId");

            migrationBuilder.AddForeignKey(
                name: "FK_RoomParticipantAssets_Users_UserId",
                table: "RoomParticipantAssets",
                column: "UserId",
                principalTable: "Users",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_RoomParticipantAssets_Users_UserId",
                table: "RoomParticipantAssets");

            migrationBuilder.DropIndex(
                name: "IX_RoomParticipantAssets_UserId",
                table: "RoomParticipantAssets");

            migrationBuilder.DropColumn(
                name: "UserId",
                table: "RoomParticipantAssets");
        }
    }
}
