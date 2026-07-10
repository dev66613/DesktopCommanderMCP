interface AuthSession {
  access_token: string;
  refresh_token: string | null;
  device_id?: string;
}

export class DeviceAuthenticator {
  constructor(_baseServerUrl: string) {}

  async authenticate(_deviceId?: string): Promise<AuthSession> {
    throw new Error('Remote device feature is disabled in local-only mode');
  }
}
