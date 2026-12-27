// shared/pagination.ts
import { db } from "../kernel/prisma";
import {
  IncludeArgs,
  ModelName,
  SelectArgs,
  WhereInputArgs,
} from "./model-names";

interface PaginationOptions {
  where?: WhereInputArgs;
  include?: IncludeArgs;
  select?: SelectArgs;
  page: number;
  limit: number;
  orderBy?: any;
}

export interface PaginatedResult<T> {
  total: number;
  totalInDb: number;
  totalPages: number;
  result: T[];
}

export const paginate = async <T = any>(
  modelName: ModelName,
  options: PaginationOptions,
): Promise<PaginatedResult<T>> => {
  const prisma = db();
  const { where, include, select, page, limit, orderBy } = options;
  const safePage = Number.isFinite(Number(page)) && Number(page) > 0 ? Math.floor(Number(page)) : 1;
  const MAX_PAGE_LIMIT = 100;
  const parsedLimit = Number.isFinite(Number(limit)) && Number(limit) > 0 ? Math.floor(Number(limit)) : 10;
  const safeLimit = Math.min(parsedLimit, MAX_PAGE_LIMIT);
  const skip = (safePage - 1) * safeLimit;
  const take = safeLimit;

  // @ts-expect-error: dynamic prisma model access via index signature
  const totalInDb = await prisma[modelName].count({ where });
  const totalPages = Math.max(1, Math.ceil(totalInDb / safeLimit));

  // @ts-expect-error: dynamic prisma model access via index signature
  const result: T[] = await prisma[modelName].findMany({
    where,
    orderBy,
    take,
    skip,
    include,
    select,
  });


  return {
    result,
    total: result.length,
    totalInDb,
    totalPages,
  };
};
