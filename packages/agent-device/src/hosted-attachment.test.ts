import { afterEach, expect, test, vi } from 'vitest';
import type { AttachmentInput, ProviderPluginHost } from 'agent-device/plugins';
import type { DeviceLease } from '@agent-device/contracts/device';
import mobilebox from './index.ts';
import { hostedAttachment } from './hosted-attachment.ts';
import { createMobileboxRuntime } from './runtime.ts';

const input: AttachmentInput = { sessionId: 'booking', platform: 'android', expiresAt: '2099-01-01T00:00:00.000Z', token: 'booking-token', data: { phone_id: 'phone-test', baseUrl: 'https://mobilebox.dev', android: '13' } };
const lease = { leaseId: 'lease-test', leaseProvider: 'mobilebox', backend: 'android-instance' } as DeviceLease;
const host = { clientVersion: 'test', env: { MOBILEBOX_API_KEY: 'wrong', MOBILEBOX_API_URL: 'https://wrong.invalid' } } as unknown as ProviderPluginHost;
afterEach(() => vi.unstubAllGlobals());

test('inspect is pure, assignment survives credential renewal and changes with device/origin', () => {
  vi.stubGlobal('fetch', vi.fn(() => { throw Error('unexpected network'); }));
  const facts = hostedAttachment.inspect(input);
  expect(facts.target).toBe('mobile');
  expect(hostedAttachment.inspect({ ...input, token: 'renewed', expiresAt: '2099-02-01T00:00:00.000Z' })).toEqual(facts);
  expect(hostedAttachment.inspect({ ...input, data: { ...input.data, phone_id: 'another' } })).not.toEqual(facts);
  expect(hostedAttachment.inspect({ ...input, data: { ...input.data, baseUrl: 'https://other.invalid' } })).not.toEqual(facts);
  expect(facts.assignment).not.toContain(input.token);
  expect(mobilebox().contributes[0].hostedAttachment).toBe(hostedAttachment);
});

test.each([
  { platform: 'ios' }, { token: '' }, { expiresAt: 'bad' },
  { data: {} }, { data: { phone_id: '../account' } }, { data: { phone_id: 'a', apiKey: 'secret' } },
  { data: { phone_id: 'a', android: '15' } }, { data: { phone_id: 'a', baseUrl: 'http://example.com' } },
  { data: { phone_id: 'a', baseUrl: 'https://user:pass@example.com' } },
  { data: { phone_id: 'a', baseUrl: 'https://example.com?q=x' } },
])('rejects invalid booking without exposing its contents: %j', (patch) => {
  expect(() => hostedAttachment.inspect({ ...input, ...patch } as AttachmentInput)).toThrow('Invalid Mobilebox attachment');
});

test('bind uses only booking credentials, local leases release/rebind/shutdown without renting', async () => {
  const calls: string[] = [];
  vi.stubGlobal('fetch', vi.fn(async (url, init) => {
    calls.push(`${init.method} ${url}`);
    expect(init.headers.authorization).toBe('Bearer booking-token');
    return Response.json({ results: [{ ok: true }] });
  }));
  const { runtime: raw } = await hostedAttachment.bind(host, input);
  const runtime = raw as ReturnType<typeof createMobileboxRuntime>['runtime'];
  expect(calls).toEqual([]);
  const allocated = await runtime.leaseLifecycle!.allocate!(lease);
  const device = (allocated as any).device;
  expect(device.osVersion).toBe('13');
  expect(await runtime.deviceInventoryProvider!({ leaseId: lease.leaseId, leaseProvider: 'mobilebox' } as any)).toEqual([device]);
  await expect(runtime.leaseLifecycle!.allocate!({ ...lease, leaseId: 'other' })).rejects.toThrow('Another lease');
  await runtime.getInteractor(device)!.open('com.android.settings');
  expect(calls).toEqual(['POST https://mobilebox.dev/v1/phones/phone-test/actions']);
  await runtime.getInteractor(device)!.close('com.android.settings');
  await runtime.leaseLifecycle!.release!(lease);
  expect(runtime.hasLiveSession(device)).toBe(false);
  await runtime.recoverExpiredLease(lease);
  await runtime.leaseLifecycle!.allocate!(lease);
  await runtime.shutdown();
  await runtime.recoverExpiredLease(lease);
  expect(calls.every(c => c.endsWith('/actions'))).toBe(true);
  await expect(runtime.leaseLifecycle!.allocate!(lease)).rejects.toThrow('shut down');
});

test('expired attachments reject bind and retained interactors cannot act past expiry', async () => {
  await expect(hostedAttachment.bind(host, { ...input, expiresAt: '2000-01-01T00:00:00.000Z' })).rejects.toThrow('expired');
  const now = Date.now();
  const { runtime } = createMobileboxRuntime({ apiKey: 'test', clientVersion: 'test', attached: { phoneId: 'phone-test', android: '14', endsAt: now + 1000 } });
  const allocated = await runtime.leaseLifecycle!.allocate!(lease);
  const interactor = runtime.getInteractor((allocated as any).device)!;
  vi.spyOn(Date, 'now').mockReturnValue(now + 2000);
  try { await expect(interactor.open('com.android.settings')).rejects.toThrow('expired'); }
  finally { vi.restoreAllMocks(); await runtime.shutdown(); }
});
