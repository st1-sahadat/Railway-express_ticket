import {ObjectId} from "mongodb";
import { db } from "../../config/db.ts";

export interface Train {
    _id : string;
    name: string;
    number: string;
    origin: string;
    destination: string;
    arrivalTime: string;
    timeZone: "Asia/Dhaka";
    fare: {
        amountMinor: number;
        currency: "BDT";
    };
    capacity: 100;
    confirmedCount: number;
    createAt: string;
    updateAt: string;
}
export const trainCollection = db.collection<Train>("trains")