import { createSocket } from 'node:dgram';
import { networkInterfaces } from 'node:os';

// The addresses the remote view can be opened at from other devices, best
// first: the one this computer reaches the network through, then real
// adapters, then those other devices can't reach the page through.

// Virtual adapters, by name: WSL, Hyper-V, virtual machines, VPNs, Docker.
const VIRTUAL_ADAPTER =
  /vethernet|wsl|hyper-v|virtualbox|vmware|vmnet|docker|tailscale|zerotier|wireguard|vpn|tap-|tun|utun|bridge|loopback/i;

// ...and by the maker of their network card, whatever they're named (a
// VirtualBox host-only adapter can be called just "Ethernet"): Hyper-V,
// VirtualBox, VMware, Parallels, Docker. Tunnels have no card at all.
const VIRTUAL_MAC =
  /^(00:15:5d|08:00:27|0a:00:27|00:05:69|00:0c:29|00:1c:14|00:50:56|00:1c:42|02:42:|00:00:00:00:00:00)/i;

// A documentation address (TEST-NET-1, never routed anywhere): connecting a
// UDP socket to it sends nothing, but gives the local address the system
// would use to reach the network, the one on the default route.
const ROUTE_PROBE_ADDRESS = '192.0.2.1';
const ROUTE_PROBE_PORT = 9;

let routeAddress: null | string = null;

/**
 * Finds the address of the default route again (the network may have
 * changed), for the next getRemoteViewUrls. Null when there's none (no
 * network, or no gateway).
 */
export const refreshRouteAddress = () =>
  new Promise<null | string>((resolve) => {
    let settled = false;
    const socket = createSocket('udp4');
    const done = (address: null | string) => {
      if (settled) return;
      settled = true;
      routeAddress = address;
      try {
        socket.close();
      } catch {
        // Already closed.
      }
      resolve(address);
    };
    socket.once('error', () => done(null));
    try {
      socket.connect(ROUTE_PROBE_PORT, ROUTE_PROBE_ADDRESS, () => {
        try {
          done(socket.address().address);
        } catch {
          done(null);
        }
      });
    } catch {
      done(null);
    }
  });

const addressRank = (name: string, address: string, mac: string) => {
  if (address === routeAddress) return -1;
  let rank = 0;
  if (VIRTUAL_ADAPTER.test(name) || VIRTUAL_MAC.test(mac)) rank += 10;
  // Link-local: the adapter got no address from the network.
  if (address.startsWith('169.254.')) rank += 20;
  return rank;
};

/** The addresses the page can be opened at from other devices, best first. */
export const getRemoteViewUrls = (port: number): string[] => {
  const found: { rank: number; url: string }[] = [];
  for (const [name, addresses] of Object.entries(networkInterfaces())) {
    for (const address of addresses ?? []) {
      if (address.internal || address.family !== 'IPv4') continue;
      found.push({
        rank: addressRank(name, address.address, address.mac),
        url: `http://${address.address}:${port}/`,
      });
    }
  }
  return found.toSorted((a, b) => a.rank - b.rank).map((entry) => entry.url);
};

export const __testables = {
  reset: () => {
    routeAddress = null;
  },
};
