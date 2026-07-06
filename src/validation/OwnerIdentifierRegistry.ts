import { OwnerIdentifierType } from "../models/OwnerIdentifierType";
import { ValidationResult } from "./ValidationResult";
import { validateName } from "./NameValidator";
import { validateAddress } from "./AddressValidator";

const validators = {
    name: validateName,
    address: validateAddress
};

export function validateOwnerIdentifier(
    identifier: string,
    type: OwnerIdentifierType
): ValidationResult {
    const validator = validators[type];

    return validator(identifier);
}