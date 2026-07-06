# BEING-KCC Architecture

## Layers

Layer 1
Kaspa Blockchain

↓

Layer 2
Covenant

↓

Layer 3
Reader

↓

Layer 4
Writer

↓

Layer 5
Wallet / Applications

## Design Decisions

### DD-001

Reader is responsible for discovering and indexing token UTXOs.

The Reader does not build transactions.

The Reader maintains an efficient index that allows fast lookup of token UTXOs owned by a specific address.

### DD-002

Writer is responsible for coin selection.

The Writer chooses which UTXOs should be spent in order to build the most efficient transaction.

### DD-003

The covenant MUST preserve the total token supply within a transaction.

The sum of all input token amounts MUST equal the sum of all output token amounts.

If the sums differ, the transaction MUST be rejected.

## Open Questions

### OQ-001

How is a token uniquely identified?

Current hypothesis:

- A human-readable prefix alone is not sufficient.
- Prefix + suffix improves identification but may still allow collisions.
- The unique identity of a token should be derived from its descriptor and/or genesis origin.

Status:
To be verified against the KCC20 specification.

## Specification Decisions

### SD-001

A KCC20 token is a covenant instance that implements a minimal fungible-token interface.

A KCC20-compatible covenant must maintain basic token state:

- owner_identifier
- identifier_type
- amount

A KCC20-compatible covenant must also provide a transfer entrypoint following the KCC20 transfer convention.

# DD-004 Owner Identity

The owner's identity is represented as a single object composed of:

- owner_identifier
- identifier_type

Whenever possible, APIs should accept the owner identity as a single object instead of separate parameters.

This reduces duplication and ensures consistency across Reader, Writer and Token State handling.

# DD-005 — Ownership of Data

The Writer never creates UTXOs.

The Writer creates successor token states (`nextStates`) and constructs transaction outputs from them.

Indexed UTXOs are created only by the Reader after a transaction has been accepted by the blockchain.

### DD-006 - Reader and Writer Decoupling

The Writer must not depend directly on the Reader.

The Writer obtains Indexed UTXOs through an abstract UTXO Provider interface.

The Reader is responsible for maintaining the Indexed UTXO set.

Different Reader implementations may be used without requiring any changes to the Writer.

### DD-007 - Services Layer

External data required by the Writer should be accessed through a Services layer.

Initial services:

- UTXO Provider
- Descriptor Provider

Future services may include:

- Fee Provider
- Network Provider

The Services layer exists to keep the Writer independent from concrete Reader, storage, descriptor registry, and network implementations.

## Services Layer

The Services layer provides external data to the Writer.

The Writer must not know whether the data comes from:

- a local Reader
- a database
- an API
- a mock used for testing

Initial services:

### UTXO Provider

Provides Indexed UTXOs for a given owner identity.

### Descriptor Provider

Provides the Token Descriptor for a given token covenant id.