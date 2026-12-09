import catchAsync from '../utils/catchAsync.js';
import prisma from '../prisma/client.js';
import AppError from '../utils/appError.js';
import z from 'zod';

export const getAdminStats = catchAsync(async (req, res, next) => {
  const now = new Date();
  const month =
    req.query.month !== undefined ? Number(req.query.month) : now.getMonth();
  const year =
    req.query.year !== undefined ? Number(req.query.year) : now.getFullYear();

  const startOfMonth = new Date(year, month, 1);
  const startOfNextMonth = new Date(year, month + 1, 1);

  const [newMemberships, newBooking] = await Promise.all([
    prisma.membership.findMany({
      where: {
        status: { not: 'cancelled' },
        createdAt: { gte: startOfMonth, lt: startOfNextMonth },
      },
      include: { plan: { select: { price: true } } },
    }),
    prisma.booking.findMany({
      where: {
        status: { not: 'cancelled' },
        bookedAt: { gte: startOfMonth, lt: startOfNextMonth },
      },
      include: { gymClass: { select: { price: true } } },
    }),
  ]);

  const activeMemberships = newMemberships.length;
  const totalBookings = newBooking.length;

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
