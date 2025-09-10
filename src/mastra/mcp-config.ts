import { MCPClient } from "@mastra/mcp";

// Main MCP client configuration
export const mcp = new MCPClient({
    servers: {
        zapier: {
            url: new URL(process.env.ZAPIER_MCP_URL || ""),
        },
        github: {
            url: new URL(`https://server.smithery.ai/@smithery-ai/github/mcp?api_key=${process.env.SMITHERY_API_KEY || ''}&profile=${process.env.SMITHERY_PROFILE || ''}`),
        },
        hackernews: {
            command: "npx",
            args: ["-y", "@devabdultech/hn-mcp-server"],
        },
        filesystem: {
            command: "npx",
            args: [
                "-y",
                "@modelcontextprotocol/server-filesystem",
                "/home/norris/workspace/vercel-practice/personal-ai-assistant/notes",
            ],
        },
    },
});

// Get all MCP tools
export const mcpTools = await mcp.getTools();
