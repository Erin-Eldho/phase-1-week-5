import * as path from "node:path";

// 1. Using Node.js built-in types from @types/node
const currentDirectory: string = process.cwd();
const filePath: string = path.join(currentDirectory, "index.ts");
console.log("Current directory:", currentDirectory);
console.log("File path:", filePath);


// 2. Using the fictional third-party module declarations
import { formatName, version, type Config } from "some-library";
const config: Config = {
    uppercase: true
};
const formattedName: string = formatName("Erin");
console.log("Library version:", version);
console.log("Formatted name:", formattedName);
console.log("Configuration:", config);


// 3. Using the satisfies operator
const palette = {
    primary: "#0D9488"
} satisfies Record<string, string>;
console.log("Primary color:", palette.primary);


// 4. Using the build-tool global declaration
console.log("Application version:", __APP_VERSION__);
