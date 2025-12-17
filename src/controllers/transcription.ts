import { Request, Response } from 'express';
import Transcription from '../models/Transcription'

export const createTranscription = async (req: Request, res: Response) => {
  try {
    const { audioUrl } = req.body;

    if (!audioUrl) {
      return res.status(400).json({ message: 'audioUrl is required' });
    }
    const transcriptionText = 'transcribed text';
    const doc = await Transcription.create({
      audioUrl,
      transcription: transcriptionText,
      source: 'mock'
    });

    return res.status(201).json({
      id: doc._id
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to create transcription'
    });
  }
};

export const getRecentTranscriptions = async (req: Request, res: Response) => {
  try {
    const last30Days = new Date();
    last30Days.setDate(last30Days.getDate() - 30);
    const data = await Transcription.find({
      createdAt: { $gte: last30Days }
    }).sort({ createdAt: -1 });

    return res.json(data);
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to fetch transcriptions'
    });
  }
};
