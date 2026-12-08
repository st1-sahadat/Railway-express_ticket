import type { Long, ObjectId } from "mongodb";
import { db } from "../config/db.ts";


export type TPaymentProvider = "sslcommerz" | "card" | "bkash" | "nagad" | "rocket" | "bank" | "paypal" | "cod";
export type TPaymentTransactionStatus = "pending" | "success" | "failed" | "canceled" | "refunded";
export type TCurrency = "BDT";
export type TMoney = {
    amountMinor: Long;
    currency: TCurrency;
}

export interface IPaymentMethod {
  _id: ObjectId;
  bookingId: ObjectId;
  provider?: TPaymentProvider; // visa, mastercard, bkash, etc.
  providerTransactionId: string;
  paymentValidationId?: string | null;
  status: TPaymentTransactionStatus;
  amount: TMoney;
  userEmail: string;
  userId: string;
  accountName?: string;
  accountNumberLast4?: string; // last 4 digits only
  phone?: string; // for bkash / nagad / rocket
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
export const paymentCollection = db.collection<IPaymentMethod>("payments");