import type { Request, Response } from "express";
import paymentService from "./payment.service.ts";

const getAllPayment = async (req: Request, res: Response) =>{
    const payment = await paymentService.loadAllPayment();
    res.send({data: payment})
}

export default {getAllPayment};