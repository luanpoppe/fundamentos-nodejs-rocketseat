import http from "node:http";
import { Readable, Writable, Transform } from "node:stream";

class InverseNumberStream extends Transform {
  _transform(chunk, encoding, callback) {
    const transformed = Number(chunk.toString()) * -1;

    console.log("transformed: ", transformed);

    callback(null, Buffer.from(transformed.toString()));
  }
}

const server = http.createServer((req, res) => {
  console.log("COMEÇOU");
  return req.pipe(new InverseNumberStream()).pipe(res);
});

console.log("Começando a ouvir na porta : ", 3334);
server.listen(3334);
