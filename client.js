'use strict';

const path = require('node:path');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const PROTO_PATH = path.join(__dirname, 'hello.proto');

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: false,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});

const helloProto = grpc.loadPackageDefinition(packageDefinition).hello;

const client = new helloProto.Greeter(
  'localhost:50051',
  grpc.credentials.createInsecure()
);

const name = process.argv[2] || 'TestUser';

client.sayHello({ name }, (err, response) => {
  if (err) {
    console.error('Erreur cote client :', err);
    return;
  }

  console.log('Reponse du serveur :', response.message);
});
