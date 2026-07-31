import express from "express";

import {
  createInvoice,
  getInvoices,
  getInvoice,
  updatePayment,
  deleteInvoice,
} from "../controllers/invoiceController.js";


const router = express.Router();


router.post(
  "/",
  createInvoice
);


router.get(
  "/",
  getInvoices
);


router.get(
  "/:id",
  getInvoice
);


router.put(
  "/:id/payment",
  updatePayment
);


router.delete(
  "/:id",
  deleteInvoice
);


export default router;