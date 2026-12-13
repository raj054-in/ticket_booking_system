"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const db_1 = require("./config/db");
const startServer = async () => {
    const port = 9000;
    const dns = require('dns');
    dns.setServers([
        '1.1.1.1',
        '8.8.8.8'
    ]);
    await (0, db_1.connectDb)();
    app_1.default.listen(port, () => {
        console.log(`Listening on port: ${port}`);
    });
};
startServer();
