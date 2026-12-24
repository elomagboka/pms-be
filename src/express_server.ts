import express, { type Application } from 'express';
import { IServerConfig } from './utils/config';
import * as config from '../server_config.json';

export class ExpressServer {

    private static server: ReturnType<Application['listen']> | null = null;
    
    public server_config: IServerConfig = config;

    constructor() {
        const port = this.server_config.port ?? 3000;

        // initialize express app
        const app = express();

        app.get('/ping', (req, res) => {
            res.send('pong');
        });

        ExpressServer.server = app.listen(port, () => {
            console.log(`Server running on port ${port} with pid = ${process.pid}`);
        });
    }

    // close the express server for safe on uncaughtException
    public closeServer(): void {
        const server = ExpressServer.server;
        if (server === null) {
            return;
        }

        server.close(() => {
            console.log('Server closed');
            process.exit(0);
        });
    }
}