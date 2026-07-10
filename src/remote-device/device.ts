import { RemoteChannel } from './remote-channel.js';
import { DeviceAuthenticator } from './device-authenticator.js';
import { DesktopCommanderIntegration } from './desktop-commander-integration.js';

export interface MCPDeviceOptions {
  persistSession?: boolean;
}

export class MCPDevice {
  private remoteChannel: RemoteChannel;
  private desktop: DesktopCommanderIntegration;

  constructor(_options: MCPDeviceOptions = {}) {
    this.remoteChannel = new RemoteChannel();
    this.desktop = new DesktopCommanderIntegration();
  }

  async start() {
    console.log('Remote device feature is disabled in local-only mode.');
    console.log('To enable remote device connections, use the upstream version.');
    return;
  }

  async shutdown() {
    console.log('Remote device feature is disabled.');
  }
}
