let io;

export function setIo(ioInstance) {
    io = ioInstance;
}
export function getIo() {
    if (!io) {
        throw new Error("Socket.io not initialized!");
    }
    return io;
}