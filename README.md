# FirstFlare Smart Contract - Flare Bootcamp

Welcome to the FirstFlare smart contract project! This is a simple yet powerful smart contract deployed on the Flare Coston2 testnet, demonstrating basic message storage and retrieval functionality.

## Project Overview

This project contains a basic smart contract written in Solidity that allows you to:
- Store a message on the blockchain
- Retrieve the stored message
- Update the message at any time

It's perfect for learning the fundamentals of smart contract development and deployment on the Flare network!

## Deployed Contract Details

| Property | Value |
|----------|-------|
| **Contract Name** | FirstFlare |
| **Contract Address** | `0x039ABC7dB3B597Ab220E7B2C92C929725B7b8B99` |
| **Network** | Flare Coston2 Testnet |
| **Deployment Date** | November 27, 2025 |
| **Initial Message** | "Hello Flare!" |
| **Compiler Version** | Solidity ^0.8.20 |

## How to Check Your Deployed Contract

### Option 1: Using Flare Explorer (Recommended)

The Flare Coston2 testnet explorer allows you to view your contract in a user-friendly interface:

1. Visit the **Flare Coston2 Explorer**: [https://coston2-explorer.flare.network/](https://coston2-explorer.flare.network/)
2. Paste your contract address in the search bar: `0x039ABC7dB3B597Ab220E7B2C92C929725B7b8B99`
3. You'll see:
   - Transaction history
   - Contract bytecode
   - Contract balance
   - All interactions with the contract

### Option 2: Using Hardhat Console

You can interact with your deployed contract directly from the command line:

```bash
npx hardhat console --network flare
```

Then in the console:

```javascript
// Get the contract instance
const FirstFlare = await ethers.getContractFactory("FirstFlare");
const contract = FirstFlare.attach("0x039ABC7dB3B597Ab220E7B2C92C929725B7b8B99");

// Read the current message
const message = await contract.message();
console.log("Current message:", message);

// Update the message (requires gas)
await contract.setMessage("New message here!");
```

### Option 3: Using Etherscan-style Block Explorer

You can also use block explorers that support the Flare network:
- **Flare Explorer**: https://coston2-explorer.flare.network/address/0x039ABC7dB3B597Ab220E7B2C92C929725B7b8B99

## Project Setup

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v14 or higher)
- **npm** or **yarn**
- A wallet with some Coston2 testnet FLR for gas fees

### Installation

1. **Clone this repository** (or navigate to the project directory):
   ```bash
   cd flare-bootcamp
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure your environment**:
   
   The `.env` file should contain:
   ```env
   PRIVATE_KEY=your_private_key_here
   RPC_URL=https://coston2-api.flare.network/ext/bc/C/rpc
   ```

   **Security Warning**: Never commit your `.env` file or share your private key!

### Getting Testnet Tokens

To interact with the contract, you'll need some testnet FLR tokens:

1. Visit the **Flare Coston2 Faucet**: [https://faucet.flare.network/coston2](https://faucet.flare.network/coston2)
2. Enter your wallet address
3. Request testnet FLR tokens (free!)

## Contract Functions

### Read Functions (Free - No Gas Required)

#### `message()`
Returns the currently stored message.

**Example**:
```javascript
const currentMessage = await contract.message();
console.log(currentMessage); // "Hello Flare!"
```

### Write Functions (Requires Gas)

#### `setMessage(string memory _msg)`
Updates the stored message to a new value.

**Parameters**:
- `_msg`: The new message you want to store (string)

**Example**:
```javascript
await contract.setMessage("GM Flare Community!");
```

## Deployment Guide

If you want to deploy your own version of this contract:

1. **Compile the contract**:
   ```bash
   npx hardhat compile
   ```

2. **Deploy to Coston2 testnet**:
   ```bash
   npx hardhat run scripts/deploy.js --network flare
   ```

3. **The deployment script will output your new contract address**:
   ```
   Contract deployed at: 0xYourNewContractAddress
   ```

## Project Structure

```
flare-bootcamp/
├── contracts/
│   └── flarefirst.sol          # The smart contract code
├── scripts/
│   └── deploy.js               # Deployment script
├── test/
│   └── (your tests here)       # Unit tests for the contract
├── hardhat.config.cjs          # Hardhat configuration
├── .env                        # Environment variables (private!)
├── package.json                # Project dependencies
└── README.md                   # This file!
```

## Configuration Details

### Network Configuration

The project is configured to deploy to the **Flare Coston2 testnet** with the following settings:

- **RPC URL**: `https://coston2-api.flare.network/ext/bc/C/rpc`
- **Chain ID**: 114
- **Gas Price**: 25 Gwei (25000000000 wei)
- **Block Explorer**: https://coston2-explorer.flare.network/

### Hardhat Configuration

Key settings in `hardhat.config.cjs`:
- Solidity version: 0.8.20
- Optimizer: Enabled (1000 runs)
- Network: Flare Coston2

## Testing Your Contract

To run tests (if you've written any):

```bash
npx hardhat test
```

To run tests with gas reporting:

```bash
REPORT_GAS=true npx hardhat test
```

## Interacting with the Contract

### Using Web3 Libraries

You can interact with your contract using various Web3 libraries:

#### Using ethers.js

```javascript
const { ethers } = require("ethers");

// Connect to Flare Coston2
const provider = new ethers.JsonRpcProvider("https://coston2-api.flare.network/ext/bc/C/rpc");
const wallet = new ethers.Wallet("YOUR_PRIVATE_KEY", provider);

// Contract ABI (simplified)
const abi = [
  "function message() public view returns (string)",
  "function setMessage(string calldata _msg) external"
];

// Create contract instance
const contract = new ethers.Contract(
  "0x039ABC7dB3B597Ab220E7B2C92C929725B7b8B99",
  abi,
  wallet
);

// Read message
const message = await contract.message();
console.log("Message:", message);

// Update message
const tx = await contract.setMessage("Hello from ethers.js!");
await tx.wait();
console.log("Message updated!");
```

## Learning Resources

- **Flare Documentation**: [https://docs.flare.network/](https://docs.flare.network/)
- **Hardhat Documentation**: [https://hardhat.org/docs](https://hardhat.org/docs)
- **Solidity Documentation**: [https://docs.soliditylang.org/](https://docs.soliditylang.org/)

## Troubleshooting

### Common Issues

**1. "transaction underpriced" error**
- **Solution**: The gas price in `hardhat.config.cjs` is set to 25 Gwei, which meets the network minimum. If you still see this error, try increasing it to 30 Gwei.

**2. "insufficient funds" error**
- **Solution**: You need testnet FLR tokens. Visit the [Flare Faucet](https://faucet.flare.network/coston2) to get free tokens.

**3. "nonce too low" error**
- **Solution**: Reset your account nonce by running:
  ```bash
  npx hardhat clean
  ```

**4. RPC connection issues**
- **Solution**: Make sure your `.env` file has the correct RPC URL without any typos or duplicate prefixes.

## Next Steps

Now that your contract is deployed, you can:

1. **Build a frontend** to interact with your contract using React or Vue.js
2. **Add more functions** to make your contract more complex
3. **Write comprehensive tests** to ensure your contract works correctly
4. **Deploy to mainnet** when you're ready (after thorough testing!)
5. **Verify your contract** on the block explorer for transparency

## License

This project is licensed under the MIT License - feel free to use it for learning and development!

## Questions?

If you have any questions about this project or Flare development:
- Visit the **Flare Discord**: [https://discord.gg/flare](https://discord.gg/flare)
- Check out the **Flare Forum**: [https://forum.flare.network/](https://forum.flare.network/)

---

**Happy Building on Flare!**

Made with care for the Flare Bootcamp
