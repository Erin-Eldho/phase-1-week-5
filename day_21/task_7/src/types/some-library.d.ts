declare module "some-library" {
    export function formatName(name: string): string;
    export const version: string;
    export interface Config {
        uppercase: boolean;
    }
}
