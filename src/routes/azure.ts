import { Router } from 'express';
import { azureTranscription } from '../controllers/azure';

const router = Router();

router.post('/azure-transcription', azureTranscription);

export default router;
