// Subject Class
export class Subject {
    observers = [];
    subscribe(observer) {
        this.observers.push(observer);
        return () => {
            this.observers = this.observers.filter((item) => item !== observer);
        };
    }
    notify(value) {
        this.observers.forEach((observer) => {
            observer.update(value);
        });
    }
}
// CommandHistory Class
export class CommandHistory {
    commands = [];
    undoneCommands = [];
    execute(command) {
        command.execute();
        this.commands.push(command);
        this.undoneCommands = [];
    }
    undo() {
        const command = this.commands.pop();
        if (!command) {
            return false;
        }
        command.undo();
        this.undoneCommands.push(command);
        return true;
    }
    redo() {
        const command = this.undoneCommands.pop();
        if (!command) {
            return false;
        }
        command.execute();
        this.commands.push(command);
        return true;
    }
}
