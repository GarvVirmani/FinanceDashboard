import mongoose, { Document, Model, Schema, Types } from 'mongoose';

export type RecordType = 'income' | 'expense';

export interface IRecord extends Document {
  amount: number;
  type: RecordType;
  category: string;
  date: Date;
  description?: string;
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const recordSchema = new Schema<IRecord>(
  {
    amount: { type: Number, required: true, min: 0 },
    type: { type: String, enum: ['income', 'expense'], required: true, index: true },
    category: { type: String, required: true, trim: true, index: true },
    date: { type: Date, required: true, index: true },
    description: { type: String, trim: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  },
  { timestamps: true },
);

recordSchema.index({ date: -1, category: 1, type: 1 });

export const Record = mongoose.model<IRecord>('Record', recordSchema);
