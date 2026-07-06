import { OwnerIdentifierType } from "./OwnerIdentifierType";

export type TokenState = {
    owner_identifier: string;
    identifier_type: OwnerIdentifierType;
    amount: number;
};