# TP7 - Introduction a gRPC avec Node.js

Ce projet met en place un service gRPC simple en Node.js. Le service expose une
methode distante `SayHello` qui recoit un nom et retourne un message de
salutation.

Le TP illustre les notions suivantes :

- definition d'un contrat d'API avec Protocol Buffers ;
- creation d'un serveur gRPC ;
- creation d'un client gRPC ;
- test du service avec un client Node.js ;
- test du service avec Postman.

## Technologies utilisees

- Node.js
- gRPC
- Protocol Buffers
- `@grpc/grpc-js`
- `@grpc/proto-loader`
- Postman

## Structure du projet

```text
grpc-tp/
|-- hello.proto
|-- server.js
|-- client.js
|-- package.json
|-- package-lock.json
`-- README.md
```

## Role des fichiers

### `hello.proto`

Ce fichier definit le contrat gRPC du service. Il precise le nom du package, le
service disponible, la methode appelee par les clients, le format de la requete
et le format de la reponse.

```proto
syntax = "proto3";

package hello;

service Greeter {
  rpc SayHello (HelloRequest) returns (HelloReply) {}
}

message HelloRequest {
  string name = 1;
}

message HelloReply {
  string message = 1;
}
```

Dans ce projet :

- le package s'appelle `hello` ;
- le service s'appelle `Greeter` ;
- la methode distante s'appelle `SayHello` ;
- la requete contient un champ `name` ;
- la reponse contient un champ `message`.

### `server.js`

Ce fichier demarre le serveur gRPC sur le port `50051`. Il charge le fichier
`hello.proto`, enregistre le service `Greeter`, puis associe la methode
`SayHello` a une fonction JavaScript.

Quand le serveur recoit une requete, il lit le champ `name` et retourne un
message sous la forme :

```text
Bonjour, <name> !
```

### `client.js`

Ce fichier cree un client gRPC qui se connecte au serveur sur
`localhost:50051`. Il appelle la methode distante `SayHello` en envoyant un nom,
puis affiche la reponse retournee par le serveur.

### `package.json`

Ce fichier contient les dependances du projet et les scripts de lancement.

Scripts disponibles :

```powershell
npm.cmd start
npm.cmd run client
```

## Fonctionnement de gRPC

gRPC permet a un client d'appeler une methode qui s'execute sur un serveur
distant, comme si cette methode etait locale.

Le cycle d'un appel gRPC dans ce projet est le suivant :

```text
1. Le fichier hello.proto definit le contrat du service.
2. Le serveur charge hello.proto et expose Greeter/SayHello.
3. Le client charge hello.proto pour connaitre le service disponible.
4. Le client appelle SayHello avec une requete HelloRequest.
5. gRPC encode la requete en binaire avec Protocol Buffers.
6. La requete est envoyee au serveur via HTTP/2.
7. Le serveur execute la fonction sayHello.
8. Le serveur retourne une reponse HelloReply.
9. gRPC encode la reponse en binaire avec Protocol Buffers.
10. Le client recoit la reponse et l'affiche.
```

Schema simplifie :

```text
Client Node.js ou Postman
        |
        |  HelloRequest { name: "TestUser" }
        v
Serveur gRPC : localhost:50051
        |
        |  HelloReply { message: "Bonjour, TestUser !" }
        v
Client
```

## Installation

Ouvrir un terminal dans le dossier du projet :

```powershell
cd "C:\Users\LENOVO\Desktop\SOA\tp gRPC\grpc-tp"
```

Installer les dependances :

```powershell
npm.cmd install
```

Remarque pour Windows : utiliser `npm.cmd` au lieu de `npm` si PowerShell bloque
l'execution du script `npm.ps1`.

## Demarrage du serveur

Dans un premier terminal :

```powershell
cd "C:\Users\LENOVO\Desktop\SOA\tp gRPC\grpc-tp"
npm.cmd start
```

Message attendu :

```text
Serveur gRPC demarre sur 0.0.0.0:50051
```

Le serveur doit rester ouvert pendant les tests.

## Test avec le client Node.js

Ouvrir un deuxieme terminal :

```powershell
cd "C:\Users\LENOVO\Desktop\SOA\tp gRPC\grpc-tp"
npm.cmd run client
```

Reponse attendue :

```text
Reponse du serveur : Bonjour, TestUser !
```

Pour envoyer un autre nom :

```powershell
node client.js Ahmed
```

Reponse attendue :

```text
Reponse du serveur : Bonjour, Ahmed !
```

## Test avec Postman

Avant de tester avec Postman, le serveur doit etre lance avec :

```powershell
npm.cmd start
```

Etapes dans Postman :

1. Ouvrir Postman.
2. Cliquer sur `New`.
3. Choisir `gRPC Request`.
4. Dans le champ serveur, saisir :

```text
localhost:50051
```

5. Importer le fichier proto :

```text
C:\Users\LENOVO\Desktop\SOA\tp gRPC\grpc-tp\hello.proto
```

6. Selectionner :

```text
Service : Greeter
Method  : SayHello
```

7. Dans le message de requete, envoyer :

```json
{
  "name": "TestUser"
}
```

8. Cliquer sur `Invoke`.

Reponse attendue :

```json
{
  "message": "Bonjour, TestUser !"
}
```

## Erreurs frequentes

### Le client n'arrive pas a se connecter

Verifier que le serveur est bien lance dans un autre terminal :

```powershell
npm.cmd start
```

Verifier aussi que Postman ou le client utilise bien :

```text
localhost:50051
```

### PowerShell bloque `npm`

Si cette erreur apparait :

```text
Impossible de charger le fichier npm.ps1
```

utiliser :

```powershell
npm.cmd install
npm.cmd start
npm.cmd run client
```

### La methode n'apparait pas dans Postman

Verifier que le fichier importe est bien `hello.proto` et que Postman affiche le
service `Greeter` avec la methode `SayHello`.

## Resultat attendu du TP

A la fin du TP, le service gRPC doit permettre d'envoyer une requete contenant un
nom :

```json
{
  "name": "TestUser"
}
```

et de recevoir la reponse :

```json
{
  "message": "Bonjour, TestUser !"
}
```
