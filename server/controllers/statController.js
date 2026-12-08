import catchAsync from '../utils/catchAsync.js';
import prisma from '../prisma/client.js';
import AppError from '../utils/appError.js';
import z from 'zod';

export const getAdminStats = catchAsync(async (req, res, next) => {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfNextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);

  const [newMemberships, activeMemberships, totalBookings, newBooking] =
    await Promise.all([
      prisma.membership.findMany({
        where: { status: 'active', createdAt: { gte: startOfMonth } },
        include: { plan: { select: { price: true } } },
      }),
      prisma.membership.count({ where: { status: 'active' } }),
      prisma.booking.count(),
      prisma.booking.findMany({
        where: { bookedAt: { gte: startOfMonth, lt: startOfNextMonth } },
        include: { gymClass: { select: { price: true } } },
      }),
    ]);

  const membershipRevenue = newMemberships.reduce(
    (sum, item) => sum + Number(item.plan.price),
    0,
  );

  const bookingRevenue = newBooking.reduce(
    (sum, item) => sum + Number(item.gymClass.price),
    0,
  );

  res.status(200).json({
    status: 'success',
    data: {
      activeMemberships,
      membershipRevenue,
      totalBookings,
      bookingRevenue,
    },
  });
});
