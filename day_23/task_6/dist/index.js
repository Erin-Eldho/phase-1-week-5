// FormValidator Class
export class FormValidator {
    form;
    rules;
    constructor(form, rules) {
        this.form = form;
        this.rules = rules;
    }
    getValue(name) {
        const field = this.form.elements.namedItem(String(name));
        if (!field) {
            return "";
        }
        if (field instanceof RadioNodeList) {
            return field.value;
        }
        if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
            if (field instanceof HTMLInputElement && field.type === "checkbox") {
                return (field.checked ? field.value : "");
            }
            return field.value;
        }
        return "";
    }
    validateField(name) {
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
    validate() {
        const errors = {};
        for (const name of Object.keys(this.rules)) {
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
