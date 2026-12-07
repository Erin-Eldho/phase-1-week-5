class Document {
    title;
    content;
    constructor(title, content) {
        this.title = title;
        this.content = content;
    }
    // Serializable
    toJSON() {
        return JSON.stringify({
            title: this.title,
            content: this.content
        });
    }
    fromJSON(data) {
        const parsed = JSON.parse(data);
        this.title = parsed.title;
        this.content = parsed.content;
        return this;
    }
    // Printable
    print() {
        console.log(this.content);
    }
    getDisplayName() {
        return this.title;
    }
    // Validatable
    validate() {
        const errors = [];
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
const document = new Document("TypeScript Interfaces", "Learning interfaces and implements.");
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
    toJSON() {
        return JSON.stringify({
            title: this.title,
            content: this.content
        });
    },
    fromJSON(data) {
        const parsed = JSON.parse(data);
        this.title = parsed.title;
        this.content = parsed.content;
        return this;
    }
};
const serializableObject = plainObject;
console.log("Structural Typing:", serializableObject.toJSON());
export {};
