import { Secret, TOTP } from 'otpauth';

/**
 * Public demo secret for the demo account's authenticator step.
 * It is published in the README on purpose: this is test data, not a credential.
 */
export const DEMO_TOTP_SECRET = 'MF2GYYLTFV3WKYRNMRSW23ZNGJTGCIJB';

const totp = new TOTP({
  issuer: 'Atlas demo',
  label: 'demo@atlas.test',
  algorithm: 'SHA1',
  digits: 6,
  period: 30,
  secret: Secret.fromBase32(DEMO_TOTP_SECRET),
});

/** Accepts the current code and one step either side, for clock drift. */
export function verifyDemoCode(code: string): boolean {
  if (!/^\d{6}$/.test(code)) return false;
  return totp.validate({ token: code, window: 1 }) !== null;
}
