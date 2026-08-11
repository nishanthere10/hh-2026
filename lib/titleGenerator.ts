export const BUILDER_TITLES = [
  "ELITE HACKER",
  "AUTONOMOUS AGENT BUILDER",
  "RUST ARCHITECT",
  "SOLANA DEGEN",
  "DEFI WARLOCK",
  "ZERO-KNOWLEDGE ALCHEMIST",
  "PROMPT ENGINE WIZARD",
  "FULLSTACK MAGICIAN",
  "BLOCKCHAIN SAMURAI",
  "CRYPTO NATIVE",
  "WEB3 PIONEER",
  "SMART CONTRACT NINJA",
  "CONSENSUS ENGINEER",
  "DISTRIBUTED SYSTEMS SAGE",
  "MEME COIN MAESTRO",
  "NFT ARTIST",
  "DAO ARCHITECT",
  "PROTOCOL DESIGNER",
  "VALIDATOR OPERATOR",
  "BRIDGE BUILDER",
];

export function getRandomTitle(): string {
  const randomIndex = Math.floor(Math.random() * BUILDER_TITLES.length);
  return BUILDER_TITLES[randomIndex];
}

export const TECH_TAGS = [
  { label: "Rust / Solana", value: "Rust • Solana" },
  { label: "Python / AI", value: "Python • AI/ML" },
  { label: "React / Next.js", value: "React • Next.js" },
  { label: "Solidity / EVM", value: "Solidity • EVM" },
  { label: "TypeScript", value: "TypeScript" },
  { label: "Go / Kubernetes", value: "Go • K8s" },
  { label: "Move / Sui", value: "Move • Sui" },
  { label: "Cairo / Starknet", value: "Cairo • Starknet" },
];
