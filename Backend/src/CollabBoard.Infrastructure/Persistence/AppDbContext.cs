using CollabBoard.Domain.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Reflection;
using System.Reflection.Emit;
using System.Text;

namespace CollabBoard.Infrastructure.Persistence
{
    public class AppDbContext : IdentityDbContext<ApplicationUser>
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<BoardElement> Boards { get; set; }
        public DbSet<ChatMessage> ChatMessages { get; set; }
        public DbSet<Room> Rooms { get; set; }
        public DbSet<RoomAsset> RoomAssets { get; set; }
        public DbSet<RoomParticipant> RoomParticipantAssets { get; set; }
        public DbSet<RoomSnapshot> RoomSnapshots { get; set; }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            // Apply các file cấu hình (Configuration) nằm trong project này
            builder.ApplyConfigurationsFromAssembly(Assembly.GetExecutingAssembly());

            // (Optional) Đổi tên bảng
            builder.Entity<ApplicationUser>().ToTable("Users");
            builder.Entity<IdentityRole>().ToTable("Roles");
            builder.Entity<RoomParticipant>()
                .Property(p => p.Settings)
                .HasColumnType("jsonb");
            builder.Entity<Room>()
                .Property(p => p.Settings)
                .HasColumnType("jsonb");
        }
    }
}
