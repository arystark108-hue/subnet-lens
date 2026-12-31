const assert = require("node:assert/strict");
const subnet = require("./subnet.js");

for (let p = 0; p <= 32; p++) {
  const s = subnet("192.168.42.171/" + p);
  const binary = x => x.split(".").map(n => (+n).toString(2).padStart(8, "0")).join("");
  assert.equal(binary(s.mask), "1".repeat(p) + "0".repeat(32-p));
  assert.equal(binary(s.network), s.bits.slice(0,p).padEnd(32,"0"));
  if (p < 31) assert.equal(binary(s.broadcast), s.bits.slice(0,p).padEnd(32,"1"));
  else assert.equal(s.broadcast, null);
}
const range = cidr => {
  const s = subnet(cidr);
  return [s.first, s.last, s.hosts];
};
assert.deepEqual(range("192.168.1.130/26"), ["192.168.1.129","192.168.1.190",62]);
assert.deepEqual(range("0.0.0.0/0"), ["0.0.0.1","255.255.255.254",4294967294]);
assert.deepEqual(range("10.0.0.3/31"), ["10.0.0.2","10.0.0.3",2]);
assert.deepEqual(range("255.255.255.255/32"), ["255.255.255.255","255.255.255.255",1]);
for (const bad of ["", "1.2.3/4","1.2.3.4/33","256.0.0.1/24","01.2.3.4/8","1.2.3.4/-1","1.2.3.4/","1.2.3.4/3/4"]) {
  assert.throws(() => subnet(bad));
}
console.log("Passed all 33 prefixes, four host ranges and eight invalid inputs.");
