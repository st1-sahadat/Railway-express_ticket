import { Router } from "express";
import availabilityRouter from "../modules/availability/availability.route.ts";
import trainRouter from "../modules/train/train.route.ts";
import paymentRouter from "../payment/payment.routes.ts";


const router = Router();
router.use('/availabilityRouter', availabilityRouter);
router.use('/trainRouter', trainRouter);
router.use('/paymentRouter', paymentRouter)

export default router;