export {};

// Define Rule
export type Rule<T = unknown> = {
    required?: boolean;
    minLength?: number;
    pattern?: RegExp;
    custom?: (v: T) => string | null;
};

// FormValidator Class
export class FormValidator<T extends Record<string, unknown>> {
    private form: HTMLFormElement;
    private rules: {
        [K in keyof T]?: Rule<T[K]>[];
    };

    constructor(
        form: HTMLFormElement,
        rules: { 
            [K in keyof T]?: Rule<T[K]>[] 
        }
    ) {
        this.form = form;
        this.rules = rules;
    }

    private getValue<K extends keyof T>(name: K): T[K] {
        const field = this.form.elements.namedItem(String(name));
        if (!field) {
            return "" as T[K];
        }
        if (field instanceof RadioNodeList) {
            return field.value as T[K];
        }
        if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
            if (field instanceof HTMLInputElement && field.type === "checkbox") {
                return (field.checked ? field.value : "") as T[K];
            }
            return field.value as T[K];
        }
        return "" as T[K];
    }

    private validateField<K extends keyof T>(name: K): string | null {
        const value = this.getValue(name);
        const fieldRules = this.rules[name];
        if (!fieldRules) {
            return null;
        }
        for (const rule of fieldRules) {
            if (rule.required && String(value).trim() === "") {
                return "This field is required.";
            }
            if (rule.minLength !== undefined && String(value).length < rule.minLength) {
                return `Minimum length is ${rule.minLength}.`;
            }
            if (rule.pattern && !rule.pattern.test(String(value))) {
                return "Invalid format.";
            }
            if (rule.custom) {
                const error = rule.custom(value);
                if (error !== null) {
                    return error;
                }
            }
        }
        return null;
    }

    // Validate method
    validate(): {
        valid: boolean;
        errors: Partial<Record<keyof T, string>>;
    } {
        const errors: Partial<Record<keyof T, string>> = {};
        for (const name of Object.keys(this.rules) as Array<keyof T>) {
            const error = this.validateField(name);
            if (error !== null) {
                errors[name] = error;
            }
        }
        return {
            valid: Object.keys(errors).length === 0,
            errors
        };
    }
}
