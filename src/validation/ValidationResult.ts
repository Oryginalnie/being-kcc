import { ValidationCode } from "./ValidationCode";

export type ValidationResult = {
    valid: boolean;
    code?: ValidationCode;
    message?: string;
};