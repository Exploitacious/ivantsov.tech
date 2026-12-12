// Public work links straight to source. Keep employer projects at capability
// level and leave private repos, client names and homelab endpoints out.
export type Glyph = "branches" | "cloud" | "gateway" | "notebook" | "containers" | "graph" | "chart" | "chat" | "heart";
type Illustration = { art: "terminal" | "egg" | "servers"; glyph?: never } | { glyph: Glyph; art?: never };

export type Project = Illustration & {
	id: string;
	name: string;
	summary: string;
	detail: string;
	stack: string[];
	url?: string;
};

const openSource: Project[] = [
	{
		id: "auto-m365",
		name: "Auto-M365 Suite",
		summary: "Three PowerShell toolkits that automate 40 steps of Microsoft 365 onboarding.",
		detail: "I got tired of repeating the same setup in every new tenant. TenantMaster, ATP and DLP take a configuration file and apply the Exchange and Entra settings, threat protection policies and data loss prevention templates.",
		stack: ["PowerShell", "Microsoft 365", "Graph API"],
		url: "https://github.com/Exploitacious/Auto-M365-TenantMaster",
		art: "terminal",
	},
	{
		id: "hatchling",
		name: "Hatchling",
		summary: "A desktop app that turns a conversation into a personality for an AI agent.",
		detail: "Talk through how you want the agent to work. Hatchling writes its SOUL, IDENTITY and USER files as you go. They're plain Markdown files that stay on your machine. You can use a hosted model or run it offline with Ollama.",
		stack: ["Electron", "React", "TypeScript", "Ollama"],
		url: "https://github.com/Exploitacious/hatchling",
		art: "egg",
	},
	{
		id: "ops",
		glyph: "branches",
		name: "OPS, the Operator's Shell",
		summary: "The Claude Code setup I use to split a project across several agents.",
		detail: "One agent keeps track of the plan and assigns work. The others take on individual tasks and write down what changed. I stripped out my personal details so you can start with the same setup.",
		stack: ["Claude Code", "Markdown"],
		url: "https://github.com/Exploitacious/OPS",
	},
	{
		id: "cipp",
		glyph: "cloud",
		name: "CIPP contributions",
		summary: "Fixes for the open-source platform we use to manage Microsoft 365.",
		detail: "When I hit a problem in CIPP, I send the fix upstream. My merged changes cover policy imports and overrides, alert delivery, identity templates, Defender incidents and SharePoint reporting.",
		stack: ["PowerShell", "React", "Microsoft Graph", "Azure Functions"],
		url: "https://github.com/CyberDrain/CIPP/pulls?q=is%3Apr+author%3AExploitacious+is%3Amerged",
	},
	{
		id: "metamcp",
		glyph: "gateway",
		name: "MetaMCP gateway",
		summary: "A maintained fork of the gateway that connects AI agents to their tools.",
		detail: "When upstream development slowed, I started merging community contributions into a fork. I also worked on connection pooling, session recovery, predictable tool ordering and audit logs.",
		stack: ["TypeScript", "Next.js", "Turborepo", "MCP", "Docker"],
	},
	{
		id: "onenote",
		glyph: "notebook",
		name: "OneNote to Obsidian",
		summary: "A way to move years of notes without leaving the screenshots behind.",
		detail: "The converter turns exported OneNote notebooks into Markdown and makes the text in screenshots searchable. I tested it on five notebooks with more than 560 pages and 585 images.",
		stack: ["Python", "PowerShell", "OCR", "Obsidian"],
		url: "https://github.com/Exploitacious/OneNote-to-Obsidian",
	},
	{
		id: "agentfarm",
		glyph: "containers",
		name: "agentfarm",
		summary: "One command to set up a self-hosted AI agent.",
		detail: "These are the scripts and container templates I use to provision agents on Proxmox, Debian and Ubuntu. They handle model selection, messaging, network connectivity and persistent memory.",
		stack: ["Shell", "Proxmox LXC", "Tailscale", "Docker"],
		url: "https://github.com/Exploitacious/agentfarm",
	},
];

const privateBuilds: Project[] = [
	{
		id: "homelab",
		name: "The homelab",
		summary: "My home infrastructure for 18+ self-hosted services and a small fleet of AI agents.",
		detail: "I run the family media library here. It's also where I try out ideas for new tools. The agents keep an eye on infrastructure and help with household logistics. I keep the monitoring private.",
		stack: ["Proxmox", "Docker", "MCP"],
		art: "servers",
	},
	{
		id: "entity-graph",
		glyph: "graph",
		name: "MCP platform and entity graph",
		summary: "One place to look up a client across eight or more vendor platforms.",
		detail: "Ticketing, billing and device management tools all have their own names for the same client. I built a PostgreSQL graph that ties those records together. The platform includes over 30 Model Context Protocol servers for engineers and AI agents.",
		stack: ["Python", "FastMCP", "PostgreSQL", "Alembic", "Terraform", "Docker"],
	},
	{
		id: "markets",
		glyph: "chart",
		name: "Market signals",
		summary: "A dashboard that puts options activity, liquidity and news in context.",
		detail: "I bring brokerage feeds, price data and news sentiment together on several schedules. The system tracks shifts in market conditions and sends alerts when a reading crosses a threshold. Agents can query the same data through 13 MCP tools.",
		stack: ["Python", "FastAPI", "Astro", "MCP"],
	},
	{
		id: "discovery",
		glyph: "chat",
		name: "Client discovery",
		summary: "A guided interview about what's slowing down a business.",
		detail: "I adapted Hatchling's conversation engine for the first stage of client discovery. Clients open a link and talk through their goals. The app organizes the answers into notes for the next conversation with our team.",
		stack: ["TypeScript", "Hono", "Cloudflare Workers", "D1", "Durable Objects", "React"],
	},
	{
		id: "nonprofit",
		glyph: "heart",
		name: "Volunteer management connectors",
		summary: "A way for nonprofit staff to use their volunteer software from an AI assistant.",
		detail: "I built these connectors pro bono for a local nonprofit. Staff sign in with their existing Microsoft accounts. They can see exactly what the assistant proposes to change and confirm it before it goes through.",
		stack: ["TypeScript", "Cloudflare Workers", "OAuth 2.1", "Microsoft Entra ID", "MCP", "D1"],
	},
];

export const collections = [
	{ id: "open-source", name: "Open source", projects: openSource },
	{ id: "production-builds", name: "Private builds", projects: privateBuilds },
];

export const featured = collections.flatMap(({ projects }) => projects.filter((p) => p.art !== undefined));

export const groups = [
	{ id: "featured", name: "Featured projects", projects: featured },
	...collections.map(collection => ({
		...collection,
		projects: collection.projects.filter(p => !p.art),
	})),
];

export const isPrivate = (project: Project) => privateBuilds.includes(project);
