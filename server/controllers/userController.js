import catchAsync from '../utils/catchAsync.js';
import prisma from '../prisma/client.js';
import AppError from '../utils/appError.js';
import z from 'zod';

// (never expose password)
const userSelect = {
  id: true,
  username: true,
  email: true,
  phone: true,
  role: true,
  active: true,
  createdAt: true,
};

const editMeScheme = z
  .object({
    username: z.string().min(2).optional(),
    email: z.email().optional(),
    phone: z.string().min(9).optional(),
    emergencyContact: z.string().min(9).optional(),
  })
  .strict();

//--------------------NEW SECTION--------------------
export const getMe = catchAsync(async (req, res, next) => {
  const { password, ...user } = req.user;

  res.status(200).json({ status: 'success', data: { user } });
});

//--------------------NEW SECTION--------------------
export const getUser = catchAsync(async (req, res, next) => {
  const id = Number(req.params.id);

  //1) reject negative id and non-integer
  if (!Number.isInteger(id) || id <= 0) {
    return next(new AppError('Invalid Id', 400)); //client input error 400
  }

  //2) find user
  const user = await prisma.user.findUnique({
    where: { id },
    select: userSelect,
  });

  if (!user) {
    return next(new AppError(`No user founded with id: ${id}`, 404));
  }

  //3)success - sedn the respond
  res.status(200).json({ status: 'success', data: { user } });
});

//--------------------NEW SECTION--------------------

export const editMe = catchAsync(async (req, res, next) => {
  const editInfo = editMeScheme.safeParse(req.body);

  if (!editInfo.success) {
    return next(new AppError(editInfo.error.issues[0].message, 400));
  }

  const editedUser = await prisma.user.update({
    where: { id: req.user.id },
    data: editInfo.data,
  });

  res.status(200).json({
    status: 'success',
    data: { user: editedUser },
  });
});
