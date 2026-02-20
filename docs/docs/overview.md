---
sidebar_position: 1
title: Overview
slug: /
---

# Aurion Protocol Documentation

**Version 1.0** | Last Updated: February 2026

---

## Table of Contents

1. [Introduction](#introduction)
2. [Getting Started](#getting-started)
3. [Core Concepts](#core-concepts)
4. [User Guides](#user-guides)
5. [Protocol Mechanics](#protocol-mechanics)
6. [Developer Integration](#developer-integration)
7. [Smart Contracts](#smart-contracts)
8. [Security](#security)
9. [Governance](#governance)
10. [FAQ](#faq)

---

## Introduction

### What is Aurion?

Aurion Protocol is a non-custodial credit layer that operates above existing DeFi lending protocols (Aave, Compound) to provide:

- **Cross-protocol credit aggregation** - One credit account for all your positions
- **Delegated credit guarantees** - Access higher leverage through third-party backing
- **On-chain credit scoring** - Build portable reputation across protocols
- **Advanced risk management** - Pre-emptive controls to prevent liquidations

### Why Aurion?

Traditional DeFi lending is fragmented and capital-inefficient:

- Your Aave position and Compound position are treated separately  
- You overcollateralize on each protocol independently  
- No credit history or reputation system  
- Reactive liquidations only 

**Yes Aurion!**

- Aurion solves this by creating a unified credit layer  
- 30-40% improvement in capital efficiency  
- Portable credit scores  
- Pre-emptive risk management  

### Key Benefits

| User Type | Benefits |
|-----------|----------|
| **Borrowers** | Higher LTV, lower fees (with good score), unified positions |
| **Credit Providers** | Earn 2-7% APR on idle capital without lending |
| **Protocols** | More users, enhanced features, no modification needed |
| **Institutions** | Professional infrastructure, audit trails, compliance |



## Getting Started

### Prerequisites

- **Wallet**: MetaMask, Rabby, or any WalletConnect-compatible wallet
- **Network**: Arbitrum One mainnet (or Arbitrum Sepolia for testnet)
- **Collateral**: ETH, WBTC, USDC, or other supported assets on Aave/Compound

### Quick Start (5 Minutes)

#### Step 1: Connect Wallet
1. Visit [aurionprotocol.vercel.app](https://aurionprotocol.vercel.app)
2. Click "Launch App"
3. Select your wallet and approve connection
4. Ensure you're on Arbitrum One network

<!-- #### Step 2: Create Credit Account
1. Navigate to "Credit Account" tab
2. Click "Create Account"
3. Sign transaction (one-time setup, no tokens required)
4. Your account is now created! -->

#### Step 2: View Aggregated Positions
Your dashboard automatically shows:
- Total collateral across Aave + Compound
- Total debt across protocols
- Available borrowing capacity
- Current credit score (if applicable)

#### Step 3: Borrow with Enhanced LTV
1. Select "Borrow" from the dashboard
2. Choose protocol (Aave or Compound)
3. Select asset and amount
4. See your enhanced LTV with delegated credit
5. Confirm transaction

**Done!** You're now using Aurion's credit layer.



##  Core Concepts

### 1. Credit Accounts

**What is it?**  
A unified abstraction that aggregates your positions across multiple protocols into a single credit identity.

**What it tracks:**
- `totalCollateralValue` - Sum of all collateral (Aave + Compound + others)
- `totalDebtValue` - Sum of all outstanding borrows
- `delegatedCreditValue` - Credit guarantees backing your account
- `creditScore` - Your on-chain reputation (0-1000)
- `riskTier` - Conservative, Moderate, or Aggressive

**Example:**
```
Aave: $80k collateral, $30k debt
Compound: $40k collateral, $15k debt
Delegated Credit: $20k

Your Credit Account shows:
- Total Collateral: $120k
- Total Debt: $45k
- Enhanced Capacity: $140k (with delegated credit)
- Available to Borrow: $95k
```

### 2. Credit Router

**What is it?**  
The mandatory gateway that all borrows must pass through. It validates credit eligibility before executing on underlying protocols.

**Why mandatory?**  
Since Aave/Compound don't support custom hooks, we enforce control through routing. Users voluntarily route through Aurion to access enhanced features.

**Validation checks:**
1. Aggregate LTV within limits
2. Credit score meets tier requirements
3. Delegated credit backing is sufficient
4. Protocol health factors remain safe
5. No emergency freeze conditions

### 3. Delegated Credit

**What is it?**  
Capital deposited by Credit Providers that acts as a loss buffer, enabling borrowers to exceed vanilla protocol LTV limits.

**How it works:**
```
Credit Provider deposits $100k into Conservative Pool
    ↓
System allocates $20k guarantee to Borrower A
    ↓
Borrower A can now borrow as if they have $20k extra collateral
    ↓
Credit Provider earns 2% APR fee from Borrower A
    ↓
If Borrower A defaults, $20k comes from pool (after collateral + insurance)
```

**Key points:**
- Capital is NEVER lent out
- Acts purely as loss buffer
- Providers earn fees, not lending interest
- Multiple layers protect providers (collateral → insurance → pool)

### 4. Credit Scoring

**How scores are calculated:**

| Factor | Weight | Details |
|--------|--------|---------|
| Account Age | 15% | Longer history = higher score |
| Health Factor History | 30% | Consistent high health factor |
| Repayment Behavior | 25% | On-time repayments, no defaults |
| Position Diversity | 10% | Multiple assets > single asset |
| Liquidation Events | 20% | Penalizes past liquidations |

**Score ranges:**
- 700-1000: Conservative tier (best rates)
- 500-699: Moderate tier
- 300-499: Aggressive tier
- 0-299: Restricted access

**Score benefits:**
- Lower fees
- Higher borrow limits
- More delegated credit allocation
- Early access to new features

### 5. Risk Tiers

#### Conservative Tier
- **Max LTV**: 75%
- **Credit Fee**: 2% APR
- **Requirements**: 700+ score, stable collateral
- **Best for**: Long-term positions, risk-averse users

#### Moderate Tier
- **Max LTV**: 85%
- **Credit Fee**: 4% APR
- **Requirements**: 500+ score
- **Best for**: Most users, balanced risk/reward

#### Aggressive Tier
- **Max LTV**: 95%
- **Credit Fee**: 7% APR
- **Requirements**: 300+ score
- **Best for**: Experienced users, short-term leverage

---

## User Guides

### For Borrowers

#### Creating Your First Credit Account

1. **Connect Wallet**
   - MetaMask or WalletConnect-compatible wallet
   - Switch to Arbitrum One

2. **Deposit Collateral** (if needed)
   - Deposit directly on Aave or Compound
   - Aurion reads these positions automatically

3. **Create Credit Account**
   - One-time transaction
   - No tokens required
   - Takes ~10 seconds

4. **Start Borrowing**
   - Choose protocol and asset
   - Enter amount
   - Confirm transaction

#### Understanding Your Dashboard

**Collateral Section:**
- Shows all assets across Aave + Compound
- Real-time USD values
- Asset breakdown by protocol

**Debt Section:**
- Total borrowed across protocols
- Interest rates per asset
- Time to liquidation warnings

**Credit Capacity:**
- Available borrowing power
- Enhanced capacity with delegated credit
- Utilization percentage

**Credit Score:**
- Current score (0-1000)
- Historical chart
- Factors affecting score

#### Improving Your Credit Score

**How to improve your credit score**
- Maintain health factor above 1.5  
- Make regular repayments  
- Diversify collateral across assets  
- Use multiple protocols  
- Keep positions open longer (history matters)  

**What affects your credit score**
- Let health factor drop below 1.2  
- Default on loans  
- Get liquidated  
- Max out borrowing capacity constantly  
- Close accounts frequently  

#### Managing Risk

**Monitor these metrics:**
1. **Health Factor** - Keep above 1.5 (1.2 minimum)
2. **LTV Ratio** - Stay within tier limits
3. **Credit Score** - Watch for score changes
4. **Liquidation Price** - Know your risk levels

**If health factor drops:**
1. Add more collateral
2. Repay some debt
3. Swap to less volatile collateral
4. Reduce leverage

---

### For Credit Providers

#### Becoming a Credit Provider

**What you need:**
- Capital to allocate (min: $10k recommended)
- Understanding of credit risk
- Long-term commitment (30+ days recommended)

**Steps:**

1. **Choose Risk Tier**
   - Conservative: Lower risk, 2% APR
   - Moderate: Balanced, 4% APR
   - Aggressive: Higher risk, 6% APR

2. **Deposit Capital**
   ```
   Navigate to "Provide Credit" tab
   Select tier
   Enter amount
   Approve & deposit
   ```

3. **Earn Fees**
   - Fees accrue in real-time
   - Withdraw anytime (subject to utilization)
   - Compound earnings automatically

#### Understanding Returns

**Fee Structure:**
```
Borrower pays credit access fee
    ↓
70% to Credit Providers (you)
20% to Insurance Fund
10% to Protocol Treasury
```

**Example calculation:**
```
Your deposit: $100,000
Pool utilization: 80% ($80k backing borrowers)
Average borrower fee: 4% APR

Your earnings:
$80,000 × 4% × 70% = $2,240/year
Effective APR on your capital: 2.24%
```

#### Managing Risk as a Provider

**Risk levels by tier:**

| Tier | Risk | Return | Utilization Target |
|------|------|--------|-------------------|
| Conservative | Low | 2% APR | 60-70% |
| Moderate | Medium | 4% APR | 70-80% |
| Aggressive | High | 7% APR | 80-90% |

**Protection layers:**
1. Borrower collateral (first loss)
2. Insurance Fund (second loss)
3. Your pool capital (third loss)

**Best practices:**
- Diversify across multiple tiers
- Monitor pool utilization
- Withdraw during high volatility
- Reinvest earnings for compound growth

#### Withdrawing Capital

**Instant withdrawal** (if available):
- Unused capital can be withdrawn immediately
- No fees, no waiting period

**Withdrawal queue** (if fully utilized):
- Request withdrawal
- Wait for utilization to decrease
- Typically 1-7 days
- First-in-first-out basis

---

## Protocol Mechanics

### Borrow Flow (Technical)

```
1. User calls: creditRouter.borrow(protocol, asset, amount)
   ↓
2. Router validates via CreditManager:
   - Check aggregate LTV
   - Verify credit score
   - Confirm delegated backing
   - Validate health factors
   ↓
3. If approved, execute via adapter:
   - aaveAdapter.executeBorrow() OR
   - compoundAdapter.executeBorrow()
   ↓
4. Underlying protocol disburses funds to user
   ↓
5. Router updates internal state:
   - Increment totalDebt
   - Update creditScore
   - Accrue fees
   ↓
6. Emit BorrowExecuted event
```

### Liquidation Prevention

**Unlike Aave/Compound, Aurion prevents liquidations proactively:**

#### Level 1: Early Warning (Health Factor < 1.5)
- Dashboard warning notification
- Email/SMS alert (if enabled)
- Suggested actions displayed

#### Level 2: Top-Up Required (Health Factor < 1.3)
- Borrowing restricted
- Grace period: 24 hours
- Must add collateral or repay debt

#### Level 3: Credit Recall (Health Factor < 1.2)
- Delegated credit gradually withdrawn
- Must increase personal collateral
- Forced reduction of leverage

#### Level 4: Protocol Liquidation (Health Factor < 1.0)
- Aave/Compound executes liquidation
- Insurance Fund absorbs deficit
- Credit score severely impacted

**Result:** Most users never reach Level 4

### Fee Distribution

**Every borrow generates fees:**

```solidity
creditFee = (delegatedCreditUsed / totalDebt) × tierFeeRate × time

Example:
Borrow $100k total
$30k backed by delegated credit
Moderate tier (4% APR)

Fee = ($30k / $100k) × 4% × 1 year = $1,200/year
On just the $30k delegated portion

Distribution:
$840 → Credit Providers (70%)
$240 → Insurance Fund (20%)
$120 → Protocol Treasury (10%)
```

### Insurance Fund Mechanics

**Purpose:** Backstop for tail risk events

**Funded by:**
- 20% of all credit fees
- Liquidation penalties
- Protocol treasury allocations

**Used for:**
- Covering deficits when borrower collateral insufficient
- Protecting Credit Providers from losses
- Emergency interventions

**Governance:**
- Controlled by Risk Council
- Transparent on-chain accounting
- Regular solvency reports

---

## Developer Integration

### Smart Contract Integration

#### For Protocols

**Adding Aurion support to your lending protocol:**

```solidity
// 1. Implement the IProtocolAdapter interface
contract YourProtocolAdapter is IProtocolAdapter {
    function getCollateralValue(address user, address asset) 
        external view returns (uint256);
    
    function getDebtValue(address user, address asset) 
        external view returns (uint256);
    
    function executeBorrow(
        address user, 
        address asset, 
        uint256 amount
    ) external returns (bool);
    
    function getHealthFactor(address user) 
        external view returns (uint256);
}

// 2. Register with Aurion
ICreditManager(aurionManager).registerAdapter(
    address(yourProtocol),
    address(yourAdapter)
);
```

#### For dApps

**Integrating Aurion credit features:**

```javascript
import { ethers } from 'ethers';
import AurionSDK from '@aurion/sdk';

// Initialize
const aurion = new AurionSDK(provider, {
  network: 'arbitrum',
  version: 'v1'
});

// Get user's credit account
const creditAccount = await aurion.getCreditAccount(userAddress);

console.log({
  collateral: creditAccount.totalCollateral,
  debt: creditAccount.totalDebt,
  score: creditAccount.creditScore,
  availableCredit: creditAccount.availableCapacity
});

// Execute borrow
const tx = await aurion.borrow({
  protocol: 'aave',
  asset: 'USDC',
  amount: ethers.parseUnits('1000', 6)
});

await tx.wait();
```

### REST API (Coming Soon)

**Endpoints:**

```bash
# Get credit account
GET /api/v1/accounts/:address

# Get credit score history
GET /api/v1/scores/:address/history

# Get pool stats
GET /api/v1/pools/:tier/stats

# Get supported protocols
GET /api/v1/protocols
```

### GraphQL Subgraph

**Query user positions:**

```graphql
query GetCreditAccount($user: String!) {
  creditAccount(id: $user) {
    totalCollateral
    totalDebt
    delegatedCredit
    creditScore
    riskTier
    positions {
      protocol
      collateral
      debt
    }
  }
}
```

---

## Smart Contracts

### Core Contracts

#### CreditManager
**Address:** `0x2a28d4fFf94BD0289b419FEfF54B0e18Aa0e58AB` (Arbitrum Sepolia)

**Functions:**
- `createAccount()` - Create new credit account
- `getCreditAccount(address user)` - View user account
- `validateBorrow(...)` - Check borrow eligibility
- `updateCreditScore(address user)` - Recalculate score

#### CreditRouter
**Address:** `0x1457BC5895347E2a1230b7442dCc2F1291C89F72` (Arbitrum Sepolia)

**Functions:**
- `borrow(protocol, asset, amount)` - Execute borrow
- `repay(protocol, asset, amount)` - Repay debt
- `getQuote(...)` - Preview borrow terms

#### CreditPool
**Address (Conservative):** `0x61Dcb5C372452dA0933a9a86Ed17b75B29758129`  (Aave)

**Address (Moderate):** `0x...`  (Still in production)

**Address (Aggressive):** `0x...` (Still in production)

**Functions:**
- `deposit(amount)` - Provide credit
- `requestWithdrawal(amount)` - Queue withdrawal
- `claimFees()` - Collect earned fees

### Protocol Adapters

#### AaveAdapter
**Address:** `0x5138570285b3687673e368856d5f081Ec817041a` (Arbitrum Sepolia)  
**Supports:** Aave V3

#### CompoundAdapter
**Address:** `0xda080028E147C82f10295633A7745BbA704cbab7` (Arbitrum Sepolia)  
**Supports:** Compound V3

<!-- ### ABIs

**Available at:**
- NPM: `@aurion/contracts`
- GitHub: [github.com/aurion/contracts](https://github.com/aurion)
- Etherscan: Verified contracts -->

---

<!-- ## Security

### Audits

| Firm | Date | Scope | Report |
|------|------|-------|--------|
| Trail of Bits | Q3 2026 | Core contracts | [View](https://audits.aurion.finance/tot-2026) |
| Certora | Q4 2026 | Formal verification | [View](https://audits.aurion.finance/certora-2026) |

### Bug Bounty

**Immunefi Program:**
- Critical: Up to $100,000
- High: Up to $50,000
- Medium: Up to $10,000
- Low: Up to $1,000

**Scope:** All core contracts and adapters  
**Submit:** [immunefi.com/bounty/aurion](https://immunefi.com/bounty/aurion)

### Security Best Practices

**For Users:**
- ✅ Use hardware wallets for large positions
- ✅ Double-check transaction details
- ✅ Keep health factor above 1.5
- ✅ Enable 2FA for notifications
- ❌ Never share private keys or seed phrases

**For Developers:**
- ✅ Use official SDK and contracts only
- ✅ Validate all user inputs
- ✅ Follow checks-effects-interactions pattern
- ✅ Test on testnet first
- ❌ Don't modify contract addresses in production

### Emergency Procedures

**If you suspect a security issue:**

1. **DO NOT** post publicly
2. **Email:** security@aurion.finance (PGP key available)
3. **Include:** Detailed description, proof of concept, impact assessment
4. **Response time:** <24 hours for critical, <48 hours for others

**Emergency pause:**
- Risk Council can pause protocol
- Withdrawals remain enabled during pause
- Requires 3/5 multisig signatures

---

## 🏛️ Governance

### Overview

Aurion uses a hybrid governance model:

**Token Holders** → Strategic decisions  
**Risk Council** → Risk parameters

### AURION Token

**Utility:**
- Governance voting
- Risk Council elections
- Fee discounts (staking)
- Insurance backstop participation

**Distribution:**
- 30% Community & Ecosystem
- 25% Team (4-year vest)
- 20% Investors (2-year vest)
- 15% Protocol Treasury
- 10% Insurance Fund

### Governance Process

**1. Proposal Creation**
- Minimum: 100,000 AURION tokens
- Template required
- 7-day discussion period

**2. Voting**
- Duration: 5 days
- Quorum: 10% of supply
- Threshold: 66% approval

**3. Timelock**
- 48-hour delay before execution
- Emergency veto: 5/7 Risk Council

**4. Execution**
- Automatic via governance contract
- Transparent on-chain

### Risk Council

**Members:** 7 elected experts

**Powers:**
- Adjust collateral haircuts
- Modify LTV limits by tier
- Activate emergency pause
- Manage Insurance Fund

**Elections:** Annual, token-weighted voting

**Current Members:** [View on governance portal]

---

## ❓ FAQ

### General

**Q: Is Aurion a lending protocol?**  
A: No, Aurion is a credit layer that sits *above* lending protocols. We don't lend funds - we aggregate positions and provide credit infrastructure.

**Q: Does Aurion custody my assets?**  
A: No. Your collateral stays on Aave/Compound. Borrowed funds go directly to your wallet. We only track credit state.

**Q: Which protocols does Aurion support?**  
A: Currently Aave V3 and Compound V3 on Arbitrum One. More protocols coming soon.

**Q: What are the fees?**  
A: Credit access fees of 2-7% APR (only on delegated credit portion). Plus underlying protocol rates (Aave/Compound).

### For Borrowers

**Q: How do I improve my credit score?**  
A: Maintain high health factors, make on-time repayments, diversify collateral, avoid liquidations.

**Q: Can I borrow without a credit score?**  
A: Yes, new users start at default tier (Moderate). Build score over time for better rates.

**Q: What happens if I get liquidated?**  
A: Your credit score drops significantly. Future borrowing capacity reduced. Liquidation handled by underlying protocol (Aave/Compound).

**Q: Can I close my credit account?**  
A: Yes, once all debt is repaid. Note: Closing loses your credit history and score.

### For Credit Providers

**Q: How is this different from lending on Aave?**  
A: You're not lending - you're providing credit guarantees. Capital stays in pool (not lent). You earn fees, not interest.

**Q: What's my risk?**  
A: Losses only if: (1) borrower defaults AND (2) their collateral insufficient AND (3) Insurance Fund depleted. Three layers of protection.

**Q: Can I withdraw anytime?**  
A: Instant withdrawal of unused capital. If capital backing borrowers, join withdrawal queue (typically 1-7 days).

**Q: What's the expected return?**  
A: 2-7% APR depending on tier and utilization. Historical data shows ~3.5% average across all tiers.

### Technical

**Q: Is the code open source?**  
A: Yes, core contracts are MIT licensed. View on [GitHub](https://github.com/aurion-protocol).

**Q: Has it been audited?**  
A: Yes, by Trail of Bits and Certora. Reports public at [audits.aurion.finance](https://audits.aurion.finance).

**Q: Which wallets are supported?**  
A: Any WalletConnect v2 compatible wallet (MetaMask, Rabby, Coinbase Wallet, etc).

**Q: Is there a token?**  
A: Yes, AURION token for governance. Not required for protocol use.


## Support

### Get Help

**Documentation:** [docs.aurion.finance](https://docs.aurion.finance)  
**Discord:** [discord.gg/aurion](https://discord.gg/aurion)  
**Twitter:** [@AurionProtocol_](https://twitter.com/AurionProtocol_)  
**Email:** support@aurion.finance

### Report Issues

**Bug Reports:** [github.com/aurion/issues](https://github.com/aurion/issues)  
**Security:** security@aurion.finance (PGP available)

### Office Hours

**Community Calls:** Every Wednesday, 3pm UTC  
**Developer Office Hours:** Every Friday, 2pm UTC  
**Join:** [calendar.aurion.finance](https://calendar.aurion.finance)

---

## Additional Resources

**Whitepaper:** [aurion.finance/whitepaper.pdf](https://aurion.finance/whitepaper.pdf)  
**Brand Assets:** [brand.aurion.finance](https://brand.aurion.finance)  
**Analytics:** [stats.aurion.finance](https://stats.aurion.finance)  
**Governance:** [gov.aurion.finance](https://gov.aurion.finance)

---

**Version 1.0** | Last Updated: February 2026  
© 2026 Aurion Protocol. All rights reserved.

*Building the credit layer of decentralized finance.* -->