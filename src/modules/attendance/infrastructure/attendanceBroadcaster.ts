// src/modules/attendance/infrastructure/attendanceBroadcaster.ts
import { Response } from "express";

export interface AttendanceSSEClient {
  id: string;
  tenantId: string;
  userId: string;
  res: Response;
}

export type AttendanceAction =
  | "CLOCK_IN"
  | "BREAK_START"
  | "BREAK_END"
  | "CLOCK_OUT"
  | "REOPEN"
  | "AUTO_CLOCK_OUT"
  | "ADJUSTMENT";

export interface AttendanceBroadcastPayload {
  action: AttendanceAction;
  tenantId: string;
  userId?: string;
  attendanceId?: string;
  timestamp: string;
  data?: any;
}

class AttendanceBroadcaster {
  private clients: Map<string, AttendanceSSEClient> = new Map();
  private heartbeatTimer: NodeJS.Timeout | null = null;

  constructor() {
    this.startHeartbeat();
  }

  addClient(client: AttendanceSSEClient): void {
    this.clients.set(client.id, client);

    try {
      // Send initial connection event
      client.res.write(
        `event: connected\ndata: ${JSON.stringify({
          clientId: client.id,
          timestamp: new Date().toISOString(),
          status: "connected",
        })}\n\n`,
      );
    } catch {
      this.removeClient(client.id);
    }
  }

  removeClient(clientId: string): void {
    const client = this.clients.get(clientId);
    if (client) {
      try {
        client.res.end();
      } catch {
        // Ignored
      }
      this.clients.delete(clientId);
    }
  }

  /**
   * Broadcast an attendance update to all active SSE subscribers for a given tenant.
   * If userId is provided, clients for that specific user or general supervisors receive it.
   */
  broadcast(payload: AttendanceBroadcastPayload): void {
    const message = `event: attendance_updated\ndata: ${JSON.stringify(payload)}\n\n`;

    for (const [clientId, client] of this.clients.entries()) {
      if (client.tenantId === payload.tenantId) {
        try {
          client.res.write(message);
        } catch {
          this.removeClient(clientId);
        }
      }
    }
  }

  /**
   * Keep SSE connections alive across firewalls, proxies, and load balancers.
   */
  private startHeartbeat(intervalMs = 20_000): void {
    if (this.heartbeatTimer) return;
    this.heartbeatTimer = setInterval(() => {
      for (const [clientId, client] of this.clients.entries()) {
        try {
          client.res.write(`: ping\n\n`);
        } catch {
          this.removeClient(clientId);
        }
      }
    }, intervalMs);

    // Prevent unref error in some test runners
    if (this.heartbeatTimer.unref) {
      this.heartbeatTimer.unref();
    }
  }

  getActiveClientCount(): number {
    return this.clients.size;
  }
}

export const attendanceBroadcaster = new AttendanceBroadcaster();
