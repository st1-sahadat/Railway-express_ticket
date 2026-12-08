import { Router } from "express";
import paymentController from "./payment.controller.ts";
const paymentRouter = Router();

paymentRouter.get('/', paymentController.getAllPayment)
export default paymentRouter;