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
  const skip = (page - 1) * limit;
  const take = limit;

  // @ts-expect-error: dynamic prisma model access via index signature
  const totalInDb = await prisma[modelName].count({ where });
  const totalPages = Math.ceil(totalInDb / limit);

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
