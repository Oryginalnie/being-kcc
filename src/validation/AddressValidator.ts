import { ValidationResult } from "./ValidationResult";
import { valid, invalid } from "./ValidationFactory";

export function validateAddress(identifier: string): ValidationResult {
    if (identifier.length === 0) {
        return invalid(
            "EMPTY_IDENTIFIER",
            "Owner address cannot be empty."
        );
    }

    return valid();
}