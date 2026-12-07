export {};

// Observer and Observable Interfaces
export interface Observer<T> {
    update(value: T): void;
}
export type Unsubscribe = () => void;
export interface Observable<T> {
    subscribe(observer: Observer<T>): Unsubscribe;
}

// Subject Class
export class Subject<T> implements Observable<T> {
    private observers: Observer<T>[] = [];

    subscribe(observer: Observer<T>): Unsubscribe {
        this.observers.push(observer);
        return (): void => {
            this.observers = this.observers.filter((item) => item !== observer);
        };
    }

    notify(value: T): void {
        this.observers.forEach((observer) => {
            observer.update(value);
        });
    }
}

// Command Interface
export interface Command {
    execute(): void;
    undo(): void;
}

// CommandHistory Class
export class CommandHistory {
    private commands: Command[] = [];
    private undoneCommands: Command[] = [];

    execute(command: Command): void {
        command.execute();
        this.commands.push(command);
        this.undoneCommands = [];
    }

    undo(): boolean {
        const command = this.commands.pop();
        if (!command) {
            return false;
        }
        command.undo();
        this.undoneCommands.push(command);
        return true;
    }

    redo(): boolean {
        const command = this.undoneCommands.pop();
        if (!command) {
            return false;
        }
        command.execute();
        this.commands.push(command);
        return true;
    }
}
