# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Solana flash loan protocol built using the Anchor framework. The project implements a basic flash loan mechanism where users can borrow tokens and must repay them within the same transaction.

## Architecture

### Core Components
- **Anchor Program**: Located in `programs/blueshift_anchor_flash_loan/src/lib.rs` - main Solana program with `borrow` and `repay` instructions
- **Program ID**: `BkwgTF19e9Pcj3qkRXNuKFUpf2o7jQXm7s73MKoyWX3m`
- **Account Structure**: Uses PDA (Program Derived Address) for protocol accounts with seed `b"protocol"`
- **Token Handling**: Integrates with SPL Token program using Associated Token Accounts

### Key Instructions
- `borrow(borrow_amount: u64)` - Initiates a flash loan
- `repay()` - Repays the flash loan with validation

### Account Validation
The program uses comprehensive account validation including:
- Borrower signer verification
- Protocol PDA derivation
- Associated Token Account management
- Instructions sysvar access for transaction introspection

## Development Commands

### Building and Testing
```bash
# Build the Anchor program
anchor build

# Run tests
yarn run ts-mocha -p ./tsconfig.json -t 1000000 tests/**/*.ts
# Or use the Anchor shortcut
anchor test

# Deploy to localnet
anchor deploy
```

### Code Quality
```bash
# Format TypeScript/JavaScript files
yarn lint:fix

# Check formatting
yarn lint
```

### Rust Development
- **Toolchain**: Fixed to Rust 1.89.0 with rustfmt and clippy components
- **Build Profile**: Optimized release profile with overflow checks enabled
- **Dependencies**: Anchor Lang 0.31.1 with `init-if-needed` feature, Anchor SPL 0.31.1

## Development Environment

### Prerequisites
- Rust toolchain 1.89.0 (automatically managed via `rust-toolchain.toml`)
- Solana CLI tools
- Anchor CLI
- Node.js with Yarn package manager

### Configuration
- **Cluster**: Localnet (configured in `Anchor.toml`)
- **Wallet**: Uses `~/.config/solana/id.json`
- **Package Manager**: Yarn (specified in `Anchor.toml`)

## Testing

The test suite uses:
- **Framework**: Mocha with Chai assertions
- **TypeScript**: ts-mocha for TypeScript test execution
- **Anchor Testing**: Uses Anchor's testing framework with local provider
- **Timeout**: Extended to 1,000,000ms for Solana transaction processing

Test files are located in `tests/` directory and currently contain basic initialization tests that need to be updated to match the actual program interface (current test calls `initialize()` but program has `borrow()` and `repay()`).