import { isLoopbackHostname } from '@agent-device/contracts/loopback-host';
import { AppError } from '@agent-device/kernel/errors';
import type { AttachmentInput, ProviderAgentDevicePlugin } from 'agent-device/plugins';
import { MOBILEBOX_DEFAULT_URL } from './client.ts';
import { mobileboxAndroidVersion } from './device.ts';

type HostedAttachment = NonNullable<ProviderAgentDevicePlugin['contributes'][number]['hostedAttachment']>;

/** No ambient credentials or I/O: the booking supplies the phone, token and API route. */
function readAttachment(input: AttachmentInput) {
  const { phone_id: phoneId, baseUrl, android, ...unused } = input.data;
  if (!['android', 'ios'].includes(input.platform) || typeof phoneId !== 'string' ||
      !/^[A-Za-z0-9_-]{1,128}$/.test(phoneId) || Object.keys(unused).length ||
      (input.platform === 'ios' && android !== undefined) ||
      (android !== undefined && (typeof android !== 'string' || !['12', '13', '14'].includes(android))) ||
      (baseUrl !== undefined && typeof baseUrl !== 'string') || !input.token?.trim()) throw invalid();
  const url = URL.parse(input.proxyBaseUrl ?? baseUrl ?? MOBILEBOX_DEFAULT_URL);
  if (!url || url.username || url.password || url.search || url.hash ||
      !(url.protocol === 'https:' || (url.protocol === 'http:' && isLoopbackHostname(url.hostname)))) throw invalid();
  if (input.proxyBaseUrl && baseUrl && URL.parse(baseUrl)?.href !== url.href) throw invalid();
  const endsAt = Date.parse(input.expiresAt);
  if (!Number.isFinite(endsAt)) throw invalid();
  return { phoneId, baseUrl: url.href.replace(/\/+$/, ''), platform: input.platform as 'android' | 'ios', android: input.platform === 'android' ? mobileboxAndroidVersion({ providerOsVersion: android }) : undefined, endsAt };
}

function invalid(): AppError {
  return new AppError('INVALID_ARGS', 'Invalid Mobilebox attachment: expected an Android or iOS phone_id, booking token and secure API base URL.');
}

export const hostedAttachment: HostedAttachment = {
  inspect(input) {
    const { phoneId, baseUrl } = readAttachment(input);
    return { target: 'mobile', assignment: JSON.stringify([baseUrl, phoneId]) };
  },
  async bind(host, input) {
    const attached = readAttachment(input);
    if (attached.endsAt <= Date.now()) throw new AppError('UNAUTHORIZED', 'The Mobilebox attachment expired.');
    const { createMobileboxRuntime } = await import('./runtime.ts');
    return createMobileboxRuntime({
      apiKey: input.token, baseUrl: attached.baseUrl, clientVersion: host.clientVersion, attached,
    });
  },
};
