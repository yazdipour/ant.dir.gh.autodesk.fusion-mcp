#!/usr/bin/env node

/**
 * Entry point for the Fusion MCP server extension
 * This wraps the mcp-remote package
 */

const loadServer = async () => {
	try {
		// Determine port from env or default to 27182
		const envPort = process.env.PORT;
		const parsedPort = Number.parseInt(envPort ?? "", 10);
		const port = Number.isFinite(parsedPort) && parsedPort > 0 && parsedPort <= 65535 ? parsedPort : 27182;
		const url = `http://127.0.0.1:${port}/mcp`;

		// Save original argv
		const originalArgv = process.argv;

		// Provide the server URL as the first CLI arg expected by mcp-remote
		process.argv = [process.argv[0], process.argv[1], url];

		// Dynamically import the mcp-remote proxy entry
		await import("mcp-remote/dist/proxy.js");

		// Restore original argv
		process.argv = originalArgv;
	} catch (error) {
		console.error(
			"Failed to connect to Fusion MCP server:",
			error,
		);
		process.exit(1);
	}
};

// Execute the async function
loadServer();

console.error("Fusion MCP extension running...");
