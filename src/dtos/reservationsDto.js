// Dto para a entidade Reservation/Reserva
export class ReservationResponseDTO { // id, roomId, userId, title, startTime, endTime
    constructor(reservation) {
        this.id = reservation.id;
        this.roomId = reservation.roomId;
        this.userId = reservation.userId;
        this.title = reservation.title;
        this.startTime = reservation.startTime;
        this.endTime = reservation.endTime;
        this.user = { // incluir informações do usuário associado
            id: reservation.user.id,
            username: reservation.user.username
        };
        this.room = { // incluir informações da sala associada
            id: reservation.room.id,
            name: reservation.room.name
        };
    }
}