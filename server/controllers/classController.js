import catchAsync from '../utils/catchAsync.js';
import prisma from '../prisma/client.js';
import AppError from '../utils/appError.js';
import { z } from 'zod';

const createClassSchema = z.object({
  name: z.string().min(1),
  instructorName: z.string().min(1),
  price: z.coerce.number().int().positive(),
  desc: z.string().optional(),
  locationId: z.coerce.number().int().positive(),
  startAt: z.coerce.date(), //coerce always follow with something
  durationMinutes: z.coerce.number().int().positive(),
  capacity: z.coerce.number().int().positive(),
});

const updateClassSchema = createClassSchema.partial();

// id comes from the URL (PATCH /api/v1/classes/:id), so every field is optional.
// unknown keys (id, createdAt...) are stripped by zod and can never be updated.
//--------------------NEW SECTION--------------------
export const getAllClasses = catchAsync(async (req, res, next) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.max(1, Number(req.query.limit) || 3);
  const skip = (page - 1) * limit;

  const where = { startAt: { gt: new Date() }, deletedAt: null };
  if (req.query.isLadiesOnly === 'true') {
    //url query always arrive as string...
    where.isLadiesOnly = true;
  }

  // 2. Safe Sorting (e.g., ?sort=-createdAt or ?sort=startAt)
  //  (-) sign mean highest to lowest hence the desc
  const rawSort = req.query.sort || '-createdAt';
  //if variable startWith (parametersend) desc = true,
  const desc = rawSort.startsWith('-');
  //cleanup query for prisma (neutralize the sign)
  const field = desc ? rawSort.slice(1) : rawSort;
  //whitelisting
  const allowed = ['createdAt', 'startAt'];
  const orderBy = allowed.includes(field)
    ? { [field]: desc ? 'desc' : 'asc' } // building prisma instruction
    : { createdAt: 'desc' };

  // 3. Paginated query. `_count.bookings` is kept because ClassCard reads it.
  //one round trip to the store analogy
  const [classes, total] = await Promise.all([
    prisma.class.findMany({
      where,
      orderBy,
      skip,
      take: limit,
      include: { _count: { select: { bookings: true } } },
    }),
    prisma.class.count({ where }),
  ]);

  res.status(200).json({
    status: 'success',
    data: { classes },
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
  });
});

//--------------------NEW SECTION--------------------
export const createClass = catchAsync(async (req, res, next) => {
  const result = createClassSchema.safeParse(req.body);
  console.log('this is validation', result);

  if (!result.success) {
    return next(new AppError(result.error.issues[0].message, 400));
  }

  const newClass = await prisma.class.create({ data: result.data });
  res.status(201).json({ status: 'success', data: { class: newClass } });
});

//--------------------NEW SECTION--------------------
export const getClass = catchAsync(async (req, res, next) => {
  //probably will add filter,sort,limitfield,paginate.... probably...PROBABLY
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id <= 0 || id > 2_147_483_647) {
    return next(new AppError('Invalid ID format', 400));
  }

  const foundClass = await prisma.class.findUnique({
    where: { id, deletedAt: null },
    include: { location: true },
  });

  //1) check if result exist
  if (!foundClass) {
    return next(new AppError('No class found with that id!', 404));
  }

  //2)success
  res.status(200).json({
    status: 'success',
    data: { class: foundClass },
  });
});

//--------------------NEW SECTION--------------------
export const updateClass = catchAsync(async (req, res, next) => {
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id <= 0 || id > 2_147_483_647) {
    return next(new AppError('Invalid ID format', 400));
  }

  const result = updateClassSchema.safeParse(req.body);
  // console.log('updateClassScheme:', result);
  // console.log('errorByZod:', result.error);

  if (!result.success) {
    //zod built in property .success
    return next(new AppError(result.error.issues[0].message, 400));
  }

  if (Object.keys(result.data).length === 0) {
    return next(new AppError('Please insert at least one field', 400));
  }

  const updatedClass = await prisma.class.update({
    where: { id },
    data: result.data,
  });

  res.status(200).json({
    status: 'success',
    data: { class: updatedClass },
  });
});

export const deleteClass = catchAsync(async (req, res, next) => {
  //1. find the id
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id <= 0 || id > 2_147_483_647) {
    return next(new AppError('Invalid ID format', 400));
  }

  const updateDelete = await prisma.class.update({
    where: { id },
    data: { deletedAt: new Date() },
  });

  const updateStatus = await prisma.booking.updateMany({
    where: { classId: id, status: 'upcoming' },
    data: { status: 'cancelled' },
  });


  //2.success deleting
  res.status(204).send();
});
