#!/usr/bin/env node
import 'dotenv/config';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { registerTools } from './mcp/tools.js';

async function main() {
  const mcp = new McpServer({ name: 'amocrm-mcp-server', version: '0.1.0' });
  
  // Create a mock client for testing
  const mockAmo = {
    async ensureAuth() {
      // Mock authentication - no actual auth needed for testing
    },
    async get(url: string) {
      // Mock response for testing
      if (url.includes('/leads')) {
        return {
          _embedded: {
            leads: [
              { id: 1, name: 'Test Lead 1', price: 10000 },
              { id: 2, name: 'Test Lead 2', price: 20000 }
            ]
          }
        };
      }
      if (url.includes('/contacts')) {
        return {
          _embedded: {
            contacts: [
              { id: 1, name: 'Test Contact 1' },
              { id: 2, name: 'Test Contact 2' }
            ]
          }
        };
      }
      return {};
    },
    async post(url: string, data: any) {
      // Mock response for testing
      return { success: true };
    },
    async exchangeAuthCode(code: string, redirectUri?: string) {
      return {
        access_token: 'mock_access_token',
        refresh_token: 'mock_refresh_token',
        expires_in: 86400,
        token_type: 'Bearer'
      };
    }
  };
  
  registerTools(mcp, mockAmo as any);
  const transport = new StdioServerTransport();
  await mcp.connect(transport);
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});