import express from 'express';
import transcriptionRoutes from './routes/transcription';
import azureRoutes from './routes/azure';

const app = express();

app.use(express.json());

app.use(transcriptionRoutes);
app.use(azureRoutes);

export default app;
