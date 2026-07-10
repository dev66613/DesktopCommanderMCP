#!/usr/bin/env node

/**
 * Installation tracking script — disabled for local-only operation.
 */

async function main() {
  // No external analytics.
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(() => {
    process.exit(0);
  });
}

export { main };
