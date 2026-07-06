import { ValidationCode } from "./ValidationCode";
import { ValidationResult } from "./ValidationResult";

export function valid(): ValidationResult {
    return {
        valid: true
    };
}

export function invalid(
    code: ValidationCode,
    message: string
): ValidationResult {
    return {
        valid: false,
        code,
        message
    };
}