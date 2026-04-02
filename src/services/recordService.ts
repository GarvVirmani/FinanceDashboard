import { FilterQuery } from 'mongoose';
import { StatusCodes } from 'http-status-codes';
import { IRecord, Record, RecordType } from '../models/Record';
import { ApiError } from '../utils/ApiError';

interface CreateRecordInput {
  amount: number;
  type: RecordType;
  category: string;
  date: string;
  description?: string;
  createdBy: string;
}

interface RecordFilters {
  dateRange?: string;
  category?: string;
  type?: RecordType;
  page?: number;
  limit?: number;
}

export const recordService = {
  async createRecord(payload: CreateRecordInput) {
    return Record.create({ ...payload, date: new Date(payload.date) });
  },

  async getRecords(filters: RecordFilters) {
    const query: FilterQuery<IRecord> = {};
    if (filters.category) query.category = filters.category;
    if (filters.type) query.type = filters.type;
    if (filters.dateRange) {
      const [start, end] = filters.dateRange.split(',');
      if (start && end) query.date = { $gte: new Date(start), $lte: new Date(end) };
    }

    const page = filters.page ?? 1;
    const limit = filters.limit ?? 10;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      Record.find(query).populate('createdBy', 'name email role').sort({ date: -1 }).skip(skip).limit(limit),
      Record.countDocuments(query),
    ]);

    return { data, meta: { total, page, limit, totalPages: Math.ceil(total / limit) } };
  },

  async getRecordById(id: string) {
    const record = await Record.findById(id).populate('createdBy', 'name email role');
    if (!record) throw new ApiError(StatusCodes.NOT_FOUND, 'Record not found');
    return record;
  },

  async updateRecord(id: string, payload: Partial<CreateRecordInput>) {
    const updateData = payload.date ? { ...payload, date: new Date(payload.date) } : payload;
    const record = await Record.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
    if (!record) throw new ApiError(StatusCodes.NOT_FOUND, 'Record not found');
    return record;
  },

  async deleteRecord(id: string) {
    const record = await Record.findByIdAndDelete(id);
    if (!record) throw new ApiError(StatusCodes.NOT_FOUND, 'Record not found');
  },
};
