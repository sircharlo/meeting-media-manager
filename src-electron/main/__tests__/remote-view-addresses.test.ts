import type { NetworkInterfaceInfo } from 'node:os';

import { afterEach, describe, expect, it, vi } from 'vitest';

const { interfaces, probe } = vi.hoisted(() => ({
  interfaces: { value: {} as Record<string, NetworkInterfaceInfo[]> },
  probe: { address: null as null | string, fails: false },
}));

vi.mock('node:os', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  networkInterfaces: () => interfaces.value,
}));

// The default-route probe: a UDP socket "connected" to a documentation
// address, which only asks the system which local address it would use.
vi.mock('node:dgram', () => ({
  createSocket: () => {
    const handlers: Record<string, () => void> = {};
    return {
      address: () => ({ address: probe.address, family: 'IPv4', port: 50_000 }),
      close: vi.fn(),
      connect: (_port: number, _address: string, callback: () => void) => {
        if (probe.fails) handlers.error?.();
        else callback();
      },
      once: (event: string, handler: () => void) => {
        handlers[event] = handler;
      },
    };
  },
}));

const ipv4 = (address: string, mac: string): NetworkInterfaceInfo => ({
  address,
  cidr: `${address}/24`,
  family: 'IPv4',
  internal: false,
  mac,
  netmask: '255.255.255.0',
});

// A Windows computer with Wi-Fi, a VirtualBox host-only adapter that's just
// called "Ethernet", WSL's switch, a tunnel without an address, and loopback.
const computer = {
  Ethernet: [ipv4('192.168.56.1', '0a:00:27:00:00:01')],
  'Loopback Pseudo-Interface 1': [
    { ...ipv4('127.0.0.1', '00:00:00:00:00:00'), internal: true },
  ],
  Tailscale: [ipv4('169.254.10.20', '00:00:00:00:00:00')],
  'vEthernet (WSL (Hyper-V firewall))': [
    ipv4('172.20.0.1', '00:15:5d:00:00:01'),
  ],
  WiFi: [ipv4('192.168.1.20', 'f8:ff:c2:00:00:01')],
};

afterEach(async () => {
  const { __testables } = await import('../remote-view-addresses');
  __testables.reset();
  probe.address = null;
  probe.fails = false;
});

describe('remote view addresses', () => {
  it('puts the address on the default route first', async () => {
    const { getRemoteViewUrls, refreshRouteAddress } =
      await import('../remote-view-addresses');
    interfaces.value = computer;
    probe.address = '192.168.1.20';

    expect(await refreshRouteAddress()).toBe('192.168.1.20');
    expect(getRemoteViewUrls(8787)).toEqual([
      'http://192.168.1.20:8787/',
      'http://192.168.56.1:8787/',
      'http://172.20.0.1:8787/',
      'http://169.254.10.20:8787/',
    ]);
  });

  it('knows a virtual adapter by its card, whatever its name', async () => {
    const { getRemoteViewUrls, refreshRouteAddress } =
      await import('../remote-view-addresses');
    interfaces.value = computer;
    // No default route (no gateway): the real adapter still goes first.
    probe.fails = true;

    expect(await refreshRouteAddress()).toBeNull();
    expect(getRemoteViewUrls(8787)[0]).toBe('http://192.168.1.20:8787/');
  });

  it('follows the network when it changes', async () => {
    const { getRemoteViewUrls, refreshRouteAddress } =
      await import('../remote-view-addresses');
    interfaces.value = {
      Ethernet: [ipv4('10.0.0.15', '3c:7c:3f:00:00:02')],
      WiFi: [ipv4('192.168.1.20', 'f8:ff:c2:00:00:01')],
    };
    probe.address = '10.0.0.15';
    await refreshRouteAddress();
    expect(getRemoteViewUrls(8787)[0]).toBe('http://10.0.0.15:8787/');

    probe.address = '192.168.1.20';
    await refreshRouteAddress();
    expect(getRemoteViewUrls(8787)[0]).toBe('http://192.168.1.20:8787/');
  });
});
