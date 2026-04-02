import { Record } from '../models/Record';

export const dashboardService = {
  async summary() {
    const result = await Record.aggregate([
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' },
        },
      },
    ]);

    const totalIncome = result.find((r) => r._id === 'income')?.total ?? 0;
    const totalExpenses = result.find((r) => r._id === 'expense')?.total ?? 0;

    return { totalIncome, totalExpenses, netBalance: totalIncome - totalExpenses };
  },

  async categoryTotals() {
    return Record.aggregate([
      { $group: { _id: { category: '$category', type: '$type' }, total: { $sum: '$amount' } } },
      { $project: { _id: 0, category: '$_id.category', type: '$_id.type', total: 1 } },
      { $sort: { total: -1 } },
    ]);
  },

  async monthlyTrend() {
    return Record.aggregate([
      {
        $group: {
          _id: { month: { $month: '$date' }, year: { $year: '$date' }, type: '$type' },
          total: { $sum: '$amount' },
        },
      },
      {
        $project: {
          _id: 0,
          month: '$_id.month',
          year: '$_id.year',
          type: '$_id.type',
          total: 1,
        },
      },
      { $sort: { year: 1, month: 1 } },
    ]);
  },

  async recent() {
    return Record.find().sort({ createdAt: -1 }).limit(10).populate('createdBy', 'name email');
  },
};
