import { z } from 'zod';

/**
 * @summary
 * Common Zod validation schemas and utilities
 *
 * @module utils/validation
 */

// Basic string validations
export const zString = z.string().min(1);
export const zNullableString = (maxLength?: number) => {
  let schema = z.string();
  if (maxLength) {
    schema = schema.max(maxLength);
  }
  return schema.nullable();
};

// Name validations
export const zName = z.string().min(1).max(200);
export const zNullableName = z.string().max(200).nullable();

// Description validations
export const zDescription = z.string().min(1).max(500);
export const zNullableDescription = z.string().max(500).nullable();

// Numeric validations
export const zFK = z.number().int().positive();
export const zNullableFK = z.number().int().positive().nullable();
export const zBit = z.number().int().min(0).max(1);

// Date validations
export const zDate = z.date();
export const zDateString = z.string().datetime();
export const zNullableDate = z.date().nullable();
export const zNullableDateString = z.string().datetime().nullable();

// Email validation
export const zEmail = z.string().email().max(200);
export const zNullableEmail = z.string().email().max(200).nullable();

// Phone validation
export const zPhone = z.string().max(20);
export const zNullablePhone = z.string().max(20).nullable();
