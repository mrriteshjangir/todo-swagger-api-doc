import * as cors from 'cors';
import * as express from 'express';
import * as mongoose from 'mongoose';

import * as swaggerUI from 'swagger-ui-express';
import docs from './docs';

import todoRoute from './routes/route';


import swaggerCss from './swaggerCss/swagger-css'

const db = process.env.MONGODB_URI;
if (!db) throw new Error('MONGODB_URI must be configured');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:false}));

/** Routes go here */
app.use('/api/',[todoRoute]);

app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(docs, { 
    customCss: swaggerCss,
    customSiteTitle: "Todo API Documentation"
}));

app.use((err: unknown, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error("Request failed");
    res.status(500).json({ error: "Internal server error" });
});

const port = Number(process.env.PORT || 8080);
mongoose.connect(db).then(() => {
    app.listen(port, () => console.log(`Todo API listening on port ${port}`));
}).catch(() => {
    console.error("Database connection failed");
    process.exitCode = 1;
});
