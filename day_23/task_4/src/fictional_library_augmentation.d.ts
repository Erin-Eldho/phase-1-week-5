import "./fictional_library.js";

declare module "./fictional_library.js" {
    interface FictionalLibrary {
        getVersion(): string;
    }
}
