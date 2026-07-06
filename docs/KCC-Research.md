## Reader and Writer Verification

Reader verifies accepted transactions before updating the live KCC20 UTXO set.

Writer verifies Reader-provided decoded state before constructing a new transaction.

This creates two independent verification points:

- Reader verification protects the token index.
- Writer verification protects transaction construction.

This follows the principle:

Do not trust indexed state blindly. Verify it against the actual output script.

## Open Specification Questions

### OSQ-001

What is the exact difference between:

- Token
- Token Covenant
- Token Covenant ID

The specification uses these terms deliberately, so they should not be treated as synonyms.

Status:
To be clarified from the specification.

## Insight

The Reader acts as a verified index.

Only UTXOs that successfully pass verification become part of the live KCC20 UTXO set.

The Writer can therefore operate on a trusted index, while still independently verifying every selected UTXO before building a transaction.

## State Layout

The field order in `state_layout` is part of the token format and must remain deterministic.

Both the Reader and the Writer must encode and decode token state using exactly the same field order.