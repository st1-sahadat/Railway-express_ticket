import express, { type Request, type Response } from 'express';
import trainController from './train.controller.ts';



const trainRouter = express.Router();
trainRouter.get('/', trainController.getAllTrains)

export default trainRouter;