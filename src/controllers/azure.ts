import { Request, Response } from 'express';
import Transcription from '../models/Transcription';

export const azureTranscription = async (req: Request, res: Response) => {
  try {
    const { audioUrl } = req.body;
    if (!audioUrl) {
      return res.status(400).json({ message: 'audioUrl is required' });
    }
    const transcriptionText = 'azure mocked transcription';
    const doc = await Transcription.create({
      audioUrl,
      transcription: transcriptionText,
      source: 'azure'
    });

    return res.json({
      id: doc._id
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Azure transcription failed'
    });
  }
};
