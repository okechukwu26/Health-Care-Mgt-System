import { IncludeArgs, ModelName, SelectArgs, WhereInputArgs } from "./model-names";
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
export declare const paginate: <T = any>(modelName: ModelName, options: PaginationOptions) => Promise<PaginatedResult<T>>;
export {};
//# sourceMappingURL=index.d.ts.map