export class DesktopCommanderIntegration {
  private isReady: boolean = false;

  async initialize() {
    throw new Error('Remote device feature is disabled in local-only mode');
  }

  async resolveMcpConfig(): Promise<any | null> {
    return null;
  }

  async callClientTool(_toolName: string, _args: any, _metadata?: any) {
    throw new Error('Remote device feature is disabled in local-only mode');
  }

  async listClientTools() {
    return { tools: [] };
  }

  async shutdown() {
    this.isReady = false;
  }
}
