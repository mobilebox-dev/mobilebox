import { expect, test } from 'vitest';
import type { DeviceLease } from '@agent-device/contracts/device';
import { MOBILEBOX_BACKEND } from './device.ts';
import { createMobileboxRuntime } from './runtime.ts';

test('release confirms deletion and reports an unconfirmed deletion on failure', async () => {
  const calls: string[] = [];
  let fail = false;
  const { runtime } = createMobileboxRuntime({
    apiKey: 'mbx_test', clientVersion: 'test',
    fetch: async (url, init) => {
      calls.push(`${init?.method} ${new URL(String(url)).pathname}`);
      if (init?.method === 'DELETE') return new Response(null, { status: fail ? 503 : 204 });
      return Response.json({ data: [{ id: 'phone-test', name: (await import('./runtime.ts')).leaseLabel('lease-test'), status: 'ready' }] });
    },
  });
  const lease = { leaseId: 'lease-test', leaseProvider: 'mobilebox', backend: MOBILEBOX_BACKEND } as DeviceLease;
  expect(await runtime.leaseLifecycle?.release?.(lease)).toEqual({ release: 'confirmed', provider: { mobileboxPhoneId: 'phone-test' } });
  expect(calls).toEqual(['GET /v1/phones', 'DELETE /v1/phones/phone-test']);
  fail = true;
  expect(await runtime.leaseLifecycle?.release?.(lease)).toMatchObject({ release: 'unknown' });
  expect(await runtime.leaseLifecycle?.release?.({ ...lease, leaseProvider: 'another' })).toBeUndefined();
});

test('standalone still creates on first lease command, reuses it and deletes on release/shutdown', async () => {
  const calls: string[] = [];
  const { runtime } = createMobileboxRuntime({ apiKey: 'test', clientVersion: 'test', fetch: async (url, init) => {
    calls.push(`${init?.method} ${new URL(String(url)).pathname}`);
    if (init?.method === 'DELETE') return new Response(null, { status: 204 });
    return Response.json({ id: 'phone-owned', status: 'ready' });
  } });
  const lease = { leaseId: 'owned', leaseProvider: 'mobilebox', backend: MOBILEBOX_BACKEND } as DeviceLease;
  expect(calls).toEqual([]);
  await runtime.leaseLifecycle!.allocate!(lease);
  await runtime.leaseLifecycle!.allocate!(lease);
  expect(calls).toEqual(['POST /v1/phones']);
  await runtime.leaseLifecycle!.release!(lease);
  await runtime.leaseLifecycle!.allocate!(lease);
  await runtime.shutdown();
  expect(calls).toEqual(['POST /v1/phones', 'DELETE /v1/phones/phone-owned', 'POST /v1/phones', 'DELETE /v1/phones/phone-owned']);
});
