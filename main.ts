var F = require("fs")
var { MAKEFUN_INPUT_DIR: I = "/input", MAKEFUN_OUTPUT_DIR: O = "/output" } = process.env
var n = F.readdirSync(I)[0]
var b = F.readFileSync(I + "/" + n).map(c => c > 64 & c < 123 & (c < 91 | c > 96) ? c ^ 32 : c)
if (b[b.length - 1] != 10) b = Buffer.concat([b, Buffer.of(10)])
F.writeFileSync(O + "/" + n.replace(".in", ".out"), b)
