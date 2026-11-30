import * as path from "node:path";
// 1. Using Node.js built-in types from @types/node
const currentDirectory = process.cwd();
const filePath = path.join(currentDirectory, "index.ts");
console.log("Current directory:", currentDirectory);
console.log("File path:", filePath);
// 2. Using the fictional third-party module declarations
import { formatName, version } from "some-library";
const config = {
    uppercase: true
};
const formattedName = formatName("Erin");
console.log("Library version:", version);
console.log("Formatted name:", formattedName);
console.log("Configuration:", config);
// 3. Using the satisfies operator
const palette = {
    primary: "#0D9488"
};
console.log("Primary color:", palette.primary);
// 4. Using the build-tool global declaration
console.log("Application version:", __APP_VERSION__);
