# Subnet Lens

An offline IPv4 calculator for practicing subnetting. The binary view splits an address into network and host bits so you can see what changes when you adjust the prefix.

## Try it

Download and extract the repository, then open **index.html** in a browser. Keep **subnet.js** beside it. No server, account or package installation is required.

Enter **192.168.1.130/26**. Six host bits create blocks of 64 addresses. The address 130 falls in the block from 128 through 191.

| Result | Value |
| --- | --- |
| Network | 192.168.1.128/26 |
| Mask | 255.255.255.192 |
| First and last hosts | 192.168.1.129 through 192.168.1.190 |
| Broadcast | 192.168.1.191 |
| Host slots | 62 |

Try changing the prefix to **/27**. Predict the broadcast before clicking Calculate. It should move to **192.168.1.159**.

## Scope

Counts describe subnet arithmetic only. Special-use blocks and local address reservations are not filtered. A /31 assumes a point-to-point link. A /32 represents one address. No network requests or device probes are made.

## Tests

With Node.js 18 or newer, run **node test.js** from the project directory. Tests cover all 33 prefix lengths, range boundaries and malformed input. When reporting a calculation issue, include a sample CIDR and the expected result using fictional addresses.
