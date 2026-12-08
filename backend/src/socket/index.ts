import type { Server, Socket } from 'socket.io';

export function registerSocketHandlers(io: Server): void {
  io.on('connection', (socket: Socket) => {
    socket.on('join_room', ({ roomId, username }: { roomId: string; username: string }) => {
      socket.join(roomId);
      io.to(roomId).emit('room_update', {
        roomId,
        message: `${username} joined the room.`,
      });
    });

    socket.on('leave_room', ({ roomId, username }: { roomId: string; username: string }) => {
      socket.leave(roomId);
      io.to(roomId).emit('room_update', {
        roomId,
        message: `${username} left the room.`,
      });
    });

    socket.on('game_action', (payload: { roomId: string; action: unknown }) => {
      socket.to(payload.roomId).emit('game_action', payload.action);
    });
  });
}
