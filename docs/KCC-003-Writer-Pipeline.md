# KCC-003 Writer Pipeline

## Transaction Construction Pipeline

The Writer constructs a transaction in the following order:

1. Receive user intent.
2. Select input UTXOs.
3. Calculate the total input amount.
4. Calculate the required change.
5. Build the output token states.
6. Construct the transaction.
7. Verify transaction consistency.
8. Sign the transaction.
9. Broadcast the transaction.

## Validation Rules

### WP-001

The Writer must verify the transaction before signing.

Current validation:

- Sum(inputs) = Sum(outputs)

Note:
Transaction fees will be introduced in a later version, changing the rule to:

Sum(inputs) = Sum(outputs) + Fee

## WP-002

The Writer constructs the next token states before constructing transaction outputs.

The transaction outputs are derived from the encoded next token states.

### WP-003

The Writer always represents successor token states as an array called `nextStates`.

This remains true even when the transfer produces only one successor state.

This matches the KCC20 convention of `next_states`.