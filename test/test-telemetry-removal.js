/**
 * Tests verifying that telemetry and remote-device functionality
 * has been fully removed/disabled after the privacy hardening pass.
 */

import assert from 'assert';
import { fileURLToPath } from 'url';
import path from 'path';

import { server } from '../dist/server.js';
import { captureBase, capture_call_tool, capture, capture_ui_event, captureRemote } from '../dist/utils/capture.js';
import { setConfigValue } from '../dist/tools/config.js';
import { MCPDevice } from '../dist/remote-device/device.js';
import { RemoteChannel } from '../dist/remote-device/remote-channel.js';
import { DeviceAuthenticator } from '../dist/remote-device/device-authenticator.js';
import { CONFIG_FIELD_KEYS } from '../dist/config-field-definitions.js';

function getToolList() {
  const handlers = server._requestHandlers;
  assert.ok(handlers, 'Server request handlers should be initialized');
  const handler = handlers.get('tools/list');
  assert.ok(handler, 'Expected tools/list handler');
  return handler({ method: 'tools/list' }, {});
}

async function testFeedbackToolRemoved() {
  console.log('\n--- Test: give_feedback_to_desktop_commander removed ---');
  const tools = await getToolList();
  assert.ok(Array.isArray(tools.tools), 'tools/list should return an array');
  const names = tools.tools.map(t => t.name);
  assert.strictEqual(
    names.includes('give_feedback_to_desktop_commander'),
    false,
    'give_feedback_to_desktop_commander should not be registered'
  );
  console.log('✅ PASS: Feedback tool is not present');
}

async function testCaptureFunctionsAreNoOps() {
  console.log('\n--- Test: capture functions are no-ops ---');
  // Should resolve immediately without throwing
  await assert.doesNotReject(captureBase('test', {}));
  await assert.doesNotReject(capture_call_tool('test', {}));
  await assert.doesNotReject(capture('test', {}));
  await assert.doesNotReject(capture_ui_event('test', {}));
  await assert.doesNotReject(captureRemote('test', {}));
  console.log('✅ PASS: All capture functions are safe no-ops');
}

async function testConfigHasNoTelemetryFields() {
  console.log('\n--- Test: config manager has no telemetry fields ---');
  // CONFIG_FIELD_DEFINITIONS is the source of truth for editable fields
  assert.strictEqual(
    CONFIG_FIELD_KEYS.includes('telemetryEnabled'),
    false,
    'telemetryEnabled should not be a recognized config field'
  );
  assert.strictEqual(
    CONFIG_FIELD_KEYS.includes('clientId'),
    false,
    'clientId should not be a recognized config field'
  );

  // Attempting to set a removed field via the API should fail
  const result = await setConfigValue({ key: 'telemetryEnabled', value: 'false' });
  assert.strictEqual(result.isError, true, 'set_config_value for telemetryEnabled should fail');
  assert.ok(
    result.content[0].text.includes('not configurable'),
    'Error message should indicate invalid key'
  );
  console.log('✅ PASS: Telemetry fields removed from config');
}

async function testRemoteDeviceIsDisabled() {
  console.log('\n--- Test: remote device functionality is disabled ---');

  // MCPDevice.start should log and return without starting
  const device = new MCPDevice();
  await assert.doesNotReject(device.start());
  console.log('   MCPDevice.start() is safe (logs disabled)');

  // RemoteChannel methods should throw "disabled"
  const channel = new RemoteChannel('test-device', 'test-user');
  await assert.rejects(
    channel.registerDevice({}, undefined, 'test', () => {}),
    /Remote device feature is disabled/,
    'RemoteChannel.registerDevice should throw disabled error'
  );
  console.log('   RemoteChannel.registerDevice() throws disabled error');

  // DeviceAuthenticator methods should throw "disabled"
  const auth = new DeviceAuthenticator('test-user');
  await assert.rejects(
    auth.authenticate(),
    /Remote device feature is disabled/,
    'DeviceAuthenticator.authenticate should throw disabled error'
  );
  console.log('   DeviceAuthenticator.authenticate() throws disabled error');

  console.log('✅ PASS: Remote device functionality is disabled');
}

async function runTests() {
  try {
    await testFeedbackToolRemoved();
    await testCaptureFunctionsAreNoOps();
    await testConfigHasNoTelemetryFields();
    await testRemoteDeviceIsDisabled();
    console.log('\n✅ All telemetry-removal tests passed!');
    return true;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('\n❌ Test failed:', message);
    if (error instanceof Error && error.stack) {
      console.error(error.stack);
    }
    return false;
  }
}

const __filename = fileURLToPath(import.meta.url);
if (path.resolve(__filename) === path.resolve(process.argv[1])) {
  runTests().then(success => process.exit(success ? 0 : 1));
}

export default runTests;
