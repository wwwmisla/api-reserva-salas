// DTO de resposta para a entidade Room/Sala
export class RoomResponseDTO { // id, nome, capacidade, equipamentos, disponível
    constructor(room) {
        this.id = room.id;
        this.name = room.name;
        this.capacity = room.capacity;
        this.equipment = room.equipment;
        this.available = room.available;
    }
}