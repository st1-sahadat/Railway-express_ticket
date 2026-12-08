import express, { type Request, type Response } from 'express';

const availabilityRouter = express.Router();

availabilityRouter.get('/', (req: Request, res: Response) => {
  res.send('Availability Route Running!');
});

export default availabilityRouter;