import catchAsync from '../utils/catchAsync.js';
import prisma from '../prisma/client.js';
import AppError from '../utils/appError.js';
import { z } from 'zod';

const createPlanSchema = z.object({
  name: z.string().min(1),
  durationDays: z.coerce.number().int().min(1),
  quota: z.coerce.number().int().min(1),
  price: z.coerce.number().int().min(1),
  desc: z.string().min(1),
  famAccess: z.boolean(),
  isFirstTimeOnly: z.boolean().default(false),
});

export const createPlan = catchAsync(async (req, res, next) => {
  // parse it bro
  const info = createPlanSchema.safeParse(req.body);

  if (!info.success) {
    return next(new AppError(info.error.issues[0].message, 400));
  }
  // create the plan
  const createdPlan = await prisma.plan.create({ data: info.data });

  //success
  res.status(201).json({
    status: 'success',
    data: { plan: createdPlan },
  });
});

export const getAllPlan = catchAsync(async (req, res, next) => {
  const data = await prisma.plan.findMany();

  res.status(200).json({
    status: 'success',
    data,
  });
});

export const getPlan = catchAsync(async (req, res, next) => {
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return next(new AppError('Invalid Id', 400));
  }

  const plan = await prisma.plan.findUnique({ where: { id } });

  if (!plan) return next(new AppError('No plan found with that id.', 404));

  res.status(200).json({
    status: 'success',
    data: { plan },
  });
});

export const deletePlan = catchAsync(async (req, res, next) => {
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return next(new AppError('Invalid Id', 400));
  }

  const plan = await prisma.plan.findUnique({ where: { id } });
  if (!plan) return next(new AppError('No plan found with that id.', 404));

  await prisma.plan.delete({
    where: { id },
  });

  res.status(204).send();
});

export const updatePlan = catchAsync(async (req, res, next) => {
  const updatePlanScheme = createPlanSchema.partial();
  const planId = Number(req.params.id);

  if (!Number.isSafeInteger(planId) || planId <= 0) {
    return next(new AppError('Invalid Id', 400));
  }

  const editInfo = updatePlanScheme.safeParse(req.body);

  if (!editInfo.success) {
    console.log(editInfo.error.issues);
    return next(new AppError(editInfo.error.issues[0].message, 400));
  }

  if (Object.keys(editInfo.data).length === 0) {
    return next(new AppError('Please insert at least one field', 400));
  }

  const updatedPlan = await prisma.plan.update({
    where: { id: planId },
    data: editInfo.data,
  });

  res.status(200).json({
    status: 'success',
    data: { updatedPlan },
  });
});
