"use strict";

function dotted(value) {
  return [24, 16, 8, 0].map(shift => (value >>> shift) & 255).join(".");
}

function subnet(input) {
  const parts = input.trim().split("/");
  const octets = parts[0].split(".");
  if (parts.length !== 2 || octets.length !== 4 ||
      !octets.every(x => /^(0|[1-9]\d{0,2})$/.test(x) && Number(x) <= 255) ||
      !/^(0|[1-9]\d?)$/.test(parts[1]) || Number(parts[1]) > 32) {
    throw new Error("Enter four numbers from 0 to 255 and a prefix from /0 to /32. Avoid leading zeros.");
  }
  const prefix = Number(parts[1]);
  const ip = octets.reduce((n, x) => n * 256 + Number(x), 0);
  const size = 2 ** (32 - prefix);
  const base = Math.floor(ip / size) * size;
  const end = base + size - 1;
  const reserved = prefix < 31 ? 1 : 0;
  return {
    prefix, size, network: dotted(base), mask: dotted(2 ** 32 - size),
    broadcast: reserved ? dotted(end) : null,
    first: dotted(base + reserved), last: dotted(end - reserved),
    hosts: size - 2 * reserved, bits: ip.toString(2).padStart(32, "0")
  };
}

if (typeof module !== "undefined") module.exports = subnet;
