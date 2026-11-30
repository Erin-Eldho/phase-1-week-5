export class EventEmitter {
    events;
    constructor() {
        this.events = new Map();
    }
    // Register a listener for an event
    on(event, listener) {
        if (typeof listener !== "function") {
            throw new TypeError("Listener must be a function");
        }
        if (!this.events.has(event)) {
            this.events.set(event, []);
        }
        this.events.get(event).push(listener);
        return this;
    }
    // Emit an event and pass arguments to its listeners
    emit(event, ...args) {
        const listeners = this.events.get(event);
        if (!listeners || listeners.length === 0) {
            return false;
        }
        listeners.forEach(listener => {
            listener(...args);
        });
        return true;
    }
}
