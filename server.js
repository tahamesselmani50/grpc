'use strict';

const path = require('node:path');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const PROTO_PATH = path.join(__dirname, 'hello.proto');
const SERVER_ADDRESS = '0.0.0.0:50051';

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: false,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});

const helloProto = grpc.loadPackageDefinition(packageDefinition).hello;

function sayHello(call, callback) {
  const rawName = call.request?.name ?? '';
  const name = String(rawName).trim() || 'inconnu';
  callback(null, { message: `Bonjour, ${name} !` });
}

function main() {
  const server = new grpc.Server();

  server.addService(helloProto.Greeter.service, {
    sayHello
  });

  server.bindAsync(
    SERVER_ADDRESS,
    grpc.ServerCredentials.createInsecure(),
    (err, port) => {
      if (err) {
        console.error('Erreur de demarrage du serveur gRPC :', err);
        return;
      }

      console.log(`Serveur gRPC demarre sur 0.0.0.0:${port}`);
    }
  );
}

main();
