import { Command, CommandHistory } from "./index.js";
const state = { value: "" };

// Command implementation
class AppendCommand implements Command {
    constructor(
        private state: { value: string },
        private text: string
    ) {}

    execute(): void {
        this.state.value += this.text;
    }

    undo(): void {
        if (!this.state.value.endsWith(this.text)) {
            throw new Error("Commands were not undone in the correct order.");
        }
        this.state.value = this.state.value.slice(0, -this.text.length);
    }
}

function assert(condition: boolean, message: string): void {
    if (!condition) {
        throw new Error(message);
    }
}

const history = new CommandHistory();
const commands: Command[] = [
    new AppendCommand(state, "A"),
    new AppendCommand(state, "B"),
    new AppendCommand(state, "C"),
    new AppendCommand(state, "D"),
    new AppendCommand(state, "E")
];

commands.forEach((command) => {
    history.execute(command);
});
console.log("After executing five commands:", state.value);
assert(state.value === "ABCDE", "Five commands were not executed correctly.");


for (let i = 0; i < 5; i++) {
    assert(history.undo(), "Undo failed.");
}
console.log("After undoing five commands:", state.value);
assert(state.value === "", "Five commands were not reversed correctly.");


for (let i = 0; i < 5; i++) {
    assert(history.redo(), "Redo failed.");
}
console.log("After redoing five commands:", state.value);
assert(state.value === "ABCDE", "Five commands were not redone correctly.");

console.log("All CommandHistory tests passed.");
