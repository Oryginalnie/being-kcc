# KCC-001 – Token State

## Purpose

This document defines how a KCC token stores its state inside Kaspa UTXOs.

## Goals

- Simple
- Deterministic
- Easy to validate
- Easy to extend

## Initial State

Every token UTXO contains:

owner_identifier
identifier_type
amount

## Identifier Types

The `identifier_type` field must remain extensible.

The initial BEING-KCC implementation supports:

- `name`
- `address`

Future implementations may add new identifier types without changing the core token state structure.

## State Layout

`state_layout` defines how the token state is encoded and decoded.

It specifies both the fields and their exact order.

The field order is part of the token format and must remain identical for both the Reader and the Writer.

Changing the field order changes the binary representation of the token state and breaks compatibility.

## Amount

The `amount` field represents the quantity of tokens held by the current token state.

Rules:

- The amount must be a positive integer.
- Zero-value token states must not be created.
- Negative amounts are invalid.
- Fractional amounts are not supported.

## Amount

The `amount` field is stored as an unsigned integer representing the smallest indivisible unit of the token.

BEING uses 8 decimal places.

Therefore:

- `1 BEING = 100,000,000 base units`
- `0.5 BEING = 50,000,000 base units`
- `0.00000001 BEING = 1 base unit`

Zero-value token states must not be created.

Negative amounts are invalid.

### Amount

The `amount` field is stored as an unsigned integer representing the smallest indivisible unit of the token.