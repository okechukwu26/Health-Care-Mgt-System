import { EventEmitter } from "node:events";
import { currentTenantId } from "./tenantContext";
class TypedEventBus {
    emitter = new EventEmitter();
    constructor() {
        // Cross-module handlers can be slow (invoice generation, notifications).
        // Raise the default limit rather than silently swallowing a warning.
        this.emitter.setMaxListeners(50);
    }
    emit(event, payload) {
        const fullPayload = {
            ...payload,
            tenantId: currentTenantId(),
        };
        this.emitter.emit(event, fullPayload);
    }
    on(event, handler) {
        this.emitter.on(event, (payload) => {
            // Handlers run detached from the request's async context by design —
            // errors here must not crash the request that triggered them.
            Promise.resolve(handler(payload)).catch((err) => {
                console.error(`[eventBus] handler for "${event}" failed`, err);
            });
        });
    }
}
export const eventBus = new TypedEventBus();
//# sourceMappingURL=eventBus.js.map