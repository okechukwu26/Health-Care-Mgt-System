// shared/pagination.ts
import { db } from "../kernel/prisma";
export const paginate = async (modelName, options) => {
    const prisma = db();
    const { where, include, select, page, limit, orderBy } = options;
    const skip = (page - 1) * limit;
    const take = limit;
    // @ts-expect-error: dynamic prisma model access via index signature
    const totalInDb = await prisma[modelName].count({ where });
    const totalPages = Math.ceil(totalInDb / limit);
    // @ts-expect-error: dynamic prisma model access via index signature
    const result = await prisma[modelName].findMany({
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
//# sourceMappingURL=index.js.map