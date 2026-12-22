export type ModuleId =
  | "trust-graph"
  | "mcp-server"
  | "visualizer"
  | "explorer"
  | "indexer"
  | "resolver"
  | "ledger"
  | "faucet"
  | "frontend";

type Box = [x: number, y: number, width: number, height: number];

export type StackModule = {
  id: ModuleId;
  name: string;
  plain: string;
  detail?: string;
  repo?: string;
  repoNote?: string;
  hosts: string[];
  uses: ModuleId[];
  opening: Box;
};

export type StackFloor = { name: string; intro: string; modules: StackModule[] };

export const BUILD_WIDTH = 900;
export const BUILD_HEIGHT = 740;

export const FLOORS: StackFloor[] = [
  {
    name: "Discover and observe",
    intro: "Query, explore and audit the network.",
    modules: [
      {
        id: "trust-graph",
        name: "Trust Graph",
        plain: "Finds services and ecosystems by the credentials they hold.",
        detail: "A typed discovery graph, built from verified trust results.",
        repo: "verana-labs/verana-graph",
        hosts: ["graph.testnet.verana.network/docs"],
        uses: ["resolver"],
        opening: [25, 96, 128, 114],
      },
      {
        id: "mcp-server",
        name: "MCP server",
        plain: "Lets an AI agent operate Verana, over MCP.",
        detail:
          "The agent-native surface of the stack.",
        repoNote: "Repo published later",
        hosts: [],
        uses: ["ledger", "indexer", "resolver", "trust-graph"],
        opening: [199, 96, 128, 114],
      },
      {
        id: "visualizer",
        name: "Visualizer",
        plain: "Draws the trust layer so you can explore it.",
        detail:
          "Trust registries, versions, schemas and their relationships as a network graph, with analytics computed from real on-chain state.",
        repo: "verana-labs/verana-visualizer",
        hosts: ["vis.testnet.verana.network"],
        uses: ["ledger"],
        opening: [373, 96, 128, 114],
      },
      {
        id: "explorer",
        name: "Explorer",
        plain: "Block explorer for the chain: blocks, transactions, validators.",
        repoNote: "ping.pub, third party",
        hosts: ["explorer.testnet.verana.network"],
        uses: ["ledger"],
        opening: [547, 96, 128, 114],
      },
    ],
  },
  {
    name: "Serve the trust data",
    intro:
      "The permissionless read side. Everything that only reads the ledger can be run by anyone.",
    modules: [
      {
        id: "indexer",
        name: "Indexer",
        plain: "Reads the chain block by block, so others can query it.",
        detail:
          "Indexes all Verana ledger messages and exposes them over HTTP APIs. Feeds the resolver.",
        repo: "verana-labs/verana-indexer",
        hosts: ["idx.testnet.verana.network"],
        uses: ["ledger"],
        opening: [46, 282, 258, 138],
      },
      {
        id: "resolver",
        name: "Resolver",
        plain: "The verification gate. Give it a DID, it checks what stands behind it.",
        detail:
          "Resolves DIDs, dereferences the credentials presented as Linked VPs, and verifies accreditations per the Verifiable Trust spec. Exposes the trust-resolution REST API and a ToIP TRQP interface.",
        repo: "verana-labs/verana-resolver",
        hosts: ["resolver.testnet.verana.network/docs"],
        uses: ["indexer"],
        opening: [396, 282, 258, 138],
      },
    ],
  },
  {
    name: "Run the network",
    intro:
      "The Verana L1, its own blockchain, and its utilities. Validators are members of the Verana Council. Anyone can run a non-validator node in their own datacenter.",
    modules: [
      {
        id: "ledger",
        name: "Ledger",
        plain: "The public record itself, on chain.",
        detail:
          "The Verana L1 holds the trust registries, credential schemas, permissions and trust deposits.",
        repo: "verana-labs/verana-node",
        hosts: ["rpc.testnet.verana.network", "api.testnet.verana.network"],
        uses: [],
        opening: [46, 494, 366, 190],
      },
      {
        id: "faucet",
        name: "Faucet",
        plain: "Hands out testnet VNA in a chat.",
        detail:
          "A conversational Hologram chatbot, itself a Verifiable Service: it asks for an AvatarID credential to limit access to humans.",
        repo: "verana-labs/verana-faucet-hologram-chatbot",
        hosts: ["faucet-vs.testnet.verana.network"],
        uses: [],
        opening: [474, 494, 180, 190],
      },
    ],
  },
  {
    name: "Operate as an organisation",
    intro: "The web UI to fully operate Verana as a corporation.",
    modules: [
      {
        id: "frontend",
        name: "Frontend",
        plain: "Create and manage ecosystems, schemas and accreditations. Browse trust registries.",
        repo: "verana-labs/verana-frontend",
        hosts: ["app.testnet.verana.network"],
        uses: ["ledger", "indexer", "resolver", "trust-graph"],
        opening: [735, 96, 130, 588],
      },
    ],
  },
];

export const MODULES = FLOORS.flatMap((floor) => floor.modules);
