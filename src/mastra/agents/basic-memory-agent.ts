import { openai } from '@ai-sdk/openai';
import { Agent } from '@mastra/core/agent';
import { Memory } from '@mastra/memory';

const memory = new Memory({
    options: {
        lastMessages: 4,
        semanticRecall: false,
        workingMemory: {
            enabled: true,
        },
    },
});

export const basicMemoryAgent = new Agent({
    name: 'Basic Memory Agent',
    instructions: 'You are a helpful AI assistant with memory capabilities. You can remember previous conversations and maintain context across interactions.',
    model: openai('gpt-4o-mini'),
    memory,
});