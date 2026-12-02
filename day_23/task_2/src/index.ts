export {};

interface Serializable {
    toJSON(): string;
    fromJSON(data: string): this;
}

interface Printable {
    print(): void;
    getDisplayName(): string;
}

type ValidationResult = {
    valid: boolean;
    errors: string[];
};

interface Validatable {
    validate(): ValidationResult;
}

class Document implements Serializable, Printable, Validatable {
    constructor(
        public title: string,
        public content: string
    ) {}

    // Serializable
    toJSON(): string {
        return JSON.stringify({
            title: this.title,
            content: this.content
        });
    }
    fromJSON(data: string): this {
        const parsed = JSON.parse(data) as {
            title: string;
            content: string;
        };
        this.title = parsed.title;
        this.content = parsed.content;
        return this;
    }

    // Printable
    print(): void {
        console.log(this.content);
    }
    getDisplayName(): string {
        return this.title;
    }

    // Validatable
    validate(): ValidationResult {
        const errors: string[] = [];
        if (this.title.trim() === "") {
            errors.push("Title is required");
        }
        if (this.content.trim() === "") {
            errors.push("Content is required");
        }
        return {
            valid: errors.length === 0,
            errors
        };
    }
}

const document = new Document(
    "TypeScript Interfaces",
    "Learning interfaces and implements."
);

// Test Printable
console.log("Display Name:", document.getDisplayName());
console.log("Print:");
document.print();

// Test Validatable
console.log("Validation:", document.validate());

// Test Serializable
const jsonData = document.toJSON();
console.log("JSON:", jsonData);
const restoredDocument = new Document("", "");
restoredDocument.fromJSON(jsonData);
console.log("Restored Document:", restoredDocument);


const plainObject = {
    title: "Plain Object",
    content: "This object satisfies Serializable.",
    toJSON(): string {
        return JSON.stringify({
            title: this.title,
            content: this.content
        });
    },

    fromJSON(data: string) {
        const parsed = JSON.parse(data) as {
            title: string;
            content: string;
        };

        this.title = parsed.title;
        this.content = parsed.content;

        return this;
    }
};

const serializableObject: Serializable = plainObject;
console.log("Structural Typing:", serializableObject.toJSON());
