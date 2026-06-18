import { Request, Response, NextFunction } from "express";
import { enquirySchema } from "../validators/enquiry.schema.js";
import { Enquiry } from "../models/Enquiry.js";
import { isMongoReady } from "../config/db.js";

const memoryStore: Array<{
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
}> = [];

export async function createEnquiry(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = enquirySchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: parsed.error.flatten().fieldErrors
      });
    }

    const payload = parsed.data;

    if (isMongoReady()) {
      const saved = await Enquiry.create(payload);
      return res.status(201).json({
        success: true,
        message: "Registration successful",
        data: {
          id: saved._id.toString(),
          storedIn: "mongodb"
        }
      });
    }

    const record = {
      id: crypto.randomUUID(),
      ...payload,
      createdAt: new Date().toISOString()
    };
    memoryStore.push(record);

    return res.status(201).json({
      success: true,
      message: "Registration successful",
      data: {
        id: record.id,
        storedIn: "memory"
      }
    });
  } catch (error) {
    next(error);
  }
}
