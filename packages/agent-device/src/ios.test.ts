import { afterEach, expect, test, vi } from 'vitest';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import type { DeviceLease } from '@agent-device/contracts/device';
import type { ProviderPluginHost } from 'agent-device/plugins';
import { createMobileboxRuntime } from './runtime.ts';
import { hostedAttachment } from './hosted-attachment.ts';
import { resolveMobileboxConnection, verifyMobileboxConnection } from './connection.ts';
import { mobileboxSnapshot } from './snapshot.ts';

const lease = { leaseId: 'ios-test', leaseProvider: 'mobilebox', backend: 'ios-instance' } as DeviceLease;
const input = { sessionId: 'ios', platform: 'ios' as const, expiresAt: '2099-01-01', token: 'mbx_pt1.test', data: { phone_id: 'ph_test' } };
afterEach(() => vi.unstubAllGlobals());

test('standalone iOS resolves, verifies without allocating, allocates a simulator and deletes on release', async () => {
  const calls: string[] = [];
  const fetcher: typeof fetch = async (url, init) => {
    calls.push(`${init?.method} ${new URL(String(url)).pathname}`);
    if (init?.method === 'POST') expect(JSON.parse(String(init.body))).toMatchObject({ platform: 'ios' });
    return init?.method === 'DELETE' ? new Response(null, { status: 204 }) : Response.json({ id: 'ph_test', status: 'ready' });
  };
  const flags = { platform: 'ios' as const, json: false, help: false, version: false };
  const env = { MOBILEBOX_API_KEY: 'test' };
  expect(resolveMobileboxConnection({ flags, env }).profile.platform).toBe('ios');
  expect((await verifyMobileboxConnection({ flags, env, clientVersion: 'test', fetch: fetcher })).device.platform).toBe('ios');
  const { runtime } = createMobileboxRuntime({ apiKey: 'test', clientVersion: 'test', fetch: fetcher });
  const allocation = await runtime.leaseLifecycle!.allocate!(lease);
  const device = (allocation as any).device;
  expect(device).toMatchObject({ platform: 'apple', appleOs: 'ios', kind: 'simulator', target: 'mobile', id: 'mobilebox:ios:ios-test' });
  expect(await runtime.deviceInventoryProvider!({ leaseId: lease.leaseId, leaseProvider: 'mobilebox', platform: 'apple' } as any)).toEqual([device]);
  await runtime.leaseLifecycle!.release!(lease);
  await runtime.shutdown();
  expect(calls).toEqual(['GET /v1/account', 'POST /v1/phones', 'DELETE /v1/phones/ph_test']);
});

test.each(['android', 'ios'] as const)('scoped %s attachments use only single-phone routes, including uploads and recovery', async platform => {
  const calls: string[] = [];
  vi.stubGlobal('fetch', vi.fn(async (url, init) => {
    const pathname = new URL(url).pathname;
    calls.push(`${init.method} ${pathname}`);
    expect(init.headers.authorization).toBe('Bearer mbx_pt1.test');
    expect(pathname.startsWith('/v1/phones/ph_test/')).toBe(true);
    expect(pathname).not.toMatch(/park|tokens/);
    if (pathname.endsWith('/apps')) {
      expect(init.headers['content-type']).toBe(platform === 'ios' ? 'application/zip' : 'application/vnd.android.package-archive');
      return Response.json({ package: 'com.example.test' });
    }
    expect(JSON.parse(init.body)).not.toHaveProperty('login');
    return Response.json({ results: [{ ok: true }] });
  }));
  const booking = { ...input, platform };
  expect(hostedAttachment.inspect(booking)).toEqual(hostedAttachment.inspect({ ...booking, token: 'renewed' }));
  const { runtime: raw } = await hostedAttachment.bind({ clientVersion: 'test', env: { MOBILEBOX_API_KEY: 'wrong' } } as unknown as ProviderPluginHost, booking);
  const runtime = raw as ReturnType<typeof createMobileboxRuntime>['runtime'];
  const localLease = { ...lease, backend: platform === 'ios' ? 'ios-instance' : 'android-instance' } as DeviceLease;
  const allocation = await runtime.leaseLifecycle!.allocate!(localLease);
  const device = (allocation as any).device;
  await runtime.getInteractor(device)!.open('com.example.test');
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'mb-upload-test-'));
  try {
    const app = path.join(dir, platform === 'ios' ? 'Test.app' : 'test.apk');
    if (platform === 'ios') { await fs.mkdir(app); await fs.writeFile(path.join(app, 'Info.plist'), 'fixture'); }
    else await fs.writeFile(app, 'fixture');
    await runtime.installApp!(device, 'com.example.test', app);
    if (platform === 'ios') {
      const zip = path.join(dir, 'test.zip'); await fs.writeFile(zip, 'fixture');
      await runtime.installApp!(device, 'com.example.test', zip);
      await expect(runtime.getInteractor(device)!.back()).rejects.toThrow('no system back');
    }
  } finally { await fs.rm(dir, { recursive: true, force: true }); }
  await runtime.leaseLifecycle!.release!(localLease);
  await runtime.recoverExpiredLease(localLease);
  await runtime.leaseLifecycle!.allocate!(localLease);
  await runtime.shutdown();
  await runtime.recoverExpiredLease(localLease);
  expect(calls.length).toBe(platform === 'ios' ? 3 : 2);
});

test('iOS snapshots produce native iOS acquisition with labels, bounds and field semantics', async () => {
  const result = await mobileboxSnapshot({ app: 'com.apple.Preferences', elements: [{ ref: 1, type: 'TextField', text: '', desc: 'Search', id: 'search', summary: null, bounds: [10, 20, 200, 60], center: [105, 40], state: [] }] }, { width: 402, height: 874 }, 'ios');
  expect(result).toMatchObject({ stage: 'acquired', acquisition: { producer: 'revyl-ios-tree', nodes: [{ label: 'Search', identifier: 'search', editable: true, rect: { x: 10, y: 20, width: 190, height: 40 } }] } });
});

test('iOS bookings reject Android metadata and mismatched leases', async () => {
  expect(() => hostedAttachment.inspect({ ...input, data: { ...input.data, android: '14' } })).toThrow('Invalid');
  const { runtime: raw } = await hostedAttachment.bind({ clientVersion: 'test' } as ProviderPluginHost, input);
  const runtime = raw as ReturnType<typeof createMobileboxRuntime>['runtime'];
  await expect(runtime.leaseLifecycle!.allocate!({ ...lease, backend: 'android-instance' })).rejects.toThrow('does not match');
  await runtime.shutdown();
});
