import { Agent } from "@mastra/core/agent";
import { Memory } from "@mastra/memory";
import { LibSQLStore, LibSQLVector } from "@mastra/libsql";
import { google } from "@ai-sdk/google";
import { openai } from "@ai-sdk/openai";
import { readFileSync } from "fs";
import { join } from "path";

// Load the working memory template
const templatePath = join(__dirname, "../../src/mastra/memory-templates/user-profile-template.md");
const workingMemoryTemplate = readFileSync(templatePath, "utf-8");

// Create a memory instance with semantic recall configuration
const memory = new Memory({
    storage: new LibSQLStore({
        url: "file:../../../memory.db", // Local database. Relative to the output folder
    }),
    vector: new LibSQLVector({
        connectionUrl: "file:../../../vector.db", // Vector database for semantic search
    }),
    embedder: google.textEmbedding("text-embedding-004"), // Embedder for message embeddings
    options: {
        lastMessages: 20, // Include the last 20 messages in the context
        semanticRecall: {
            topK: 3, // Retrieve top 3 most similar messages
            messageRange: {
                before: 2, // Include 2 messages before each match
                after: 1,  // Include 1 message after each match
            },
        },
        workingMemory: {
            enabled: true,
            template: workingMemoryTemplate,
        },
    },
});

// Create an agent with advanced memory capabilities
export const memoryMasterAgent = new Agent({
    name: "MemoryAgent",
    instructions: `
    You are a helpful assistant with advanced memory capabilities.
    You can remember previous conversations and user preferences.

    IMPORTANT: You have access to working memory to store persistent information about the user.
    When you learn something important about the user, update your working memory according to the template.

    Always refer to your working memory before asking for information the user has already provided.
    Use the information in your working memory to provide personalized responses.

    When the user shares personal information such as their name, location, or preferences,
    acknowledge it and update your working memory accordingly.
  `,
    model: google("gemini-2.0-flash"), // You can use "gpt-3.5-turbo" if you prefer
    memory: memory,
});
