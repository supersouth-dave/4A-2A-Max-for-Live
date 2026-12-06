const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const assets = path.join(__dirname,"src");
const original = __dirname;
const root = path.join(__dirname,"build");
fs.mkdirSync(root,{recursive:true});
const filename = "4A-2A Studio - Wrecked White Photo.amxd";
const patch = JSON.parse(fs.readFileSync(path.join(assets,"4A-2A Studio Photo.maxpat")));
const p = patch.patcher;
const files = [
    [filename, "JSON", Buffer.from(JSON.stringify(patch, null, "\t") + "\n\0")],
    ...p.dependency_cache.map(({name,type})=>[name,type,fs.readFileSync(path.join(assets,name))]),
    ["4a2a-license.txt", "TEXT", fs.readFileSync(path.join(original, "LICENSE.txt"))]
];
function uint(value) {
    const b = Buffer.alloc(4);
    b.writeUInt32BE(value);
    return b;
}
function atom(tag, data) {
    return Buffer.concat([Buffer.from(tag), uint(data.length + 8), data]);
}
function cstring(value) {
    const b = Buffer.from(value + "\0");
    return Buffer.concat([b, Buffer.alloc((4 - b.length % 4) % 4)]);
}
let offset = 16;
const entries = files.map(([name, type, data], index) => {
    const entry = atom("dire", Buffer.concat([
        atom("type", Buffer.from(type)), atom("fnam", cstring(name)),
        atom("sz32", uint(data.length)), atom("of32", uint(offset)),
        atom("vers", uint(0)), atom("flag", uint(index === 0 ? 17 : 0)),
        atom("mdat", uint(Math.floor(Date.now()/1000) + 2082844800))
    ]));
    offset += data.length;
    return entry;
});
const payload = Buffer.concat([
    Buffer.from("mx@c"), uint(16), uint(0), uint(offset),
    ...files.map(entry => entry[2]), atom("dlst", Buffer.concat(entries))
]);
const header = Buffer.from('616d706604000000616161616d657461040000000000000070746368a8710000','hex');
header.writeUInt32LE(7, 20);
header.writeUInt32LE(payload.length, 28);
fs.writeFileSync(path.join(root, filename), Buffer.concat([header, payload]));
const disk = fs.readFileSync(path.join(root, filename)).subarray(32);
let entryOffset = disk.readUInt32BE(12) + 8;
for (const [name, type, data] of files) {
    assert.equal(disk.toString("ascii", entryOffset, entryOffset+4), "dire");
    const end = entryOffset + disk.readUInt32BE(entryOffset+4);
    const props = {};
    for (let i = entryOffset+8; i < end; i += disk.readUInt32BE(i+4)) {
        props[disk.toString("ascii", i, i+4)] = disk.subarray(i+8,i+disk.readUInt32BE(i+4));
    }
    assert.equal(props.fnam.toString().replace(/\0+$/, ""), name);
    assert.equal(props.type.toString(), type);
    const pos = props.of32.readUInt32BE();
    assert.deepEqual(disk.subarray(pos,pos+props.sz32.readUInt32BE()), data);
    entryOffset = end;
}
assert.equal(entryOffset, disk.length);
console.log("Verified all " + files.length + " embedded resources in " + filename);




