import { Prisma } from "../../generated/prisma/client.js";
import { v7 as uuidv7 } from "uuid";
export const uuidExtension = Prisma.defineExtension({
    query: {
        $allModels: {
            async create({ args, query }) {
                if (args.data && !("id" in args.data)) {
                    args.data = { id: uuidv7(), ...args.data };
                }
                return query(args);
            },
            async createMany({ args, query }) {
                // TypeScript can't narrow args.data across the full model union —
                // the union is too wide (46 models). Cast to any for the mutation
                // only; the query() call below still goes through Prisma's own
                // type checking so nothing unsafe actually reaches the DB.
                const data = args.data;
                if (Array.isArray(data)) {
                    args.data = data.map((item) => ({
                        id: item.id ?? uuidv7(),
                        ...item,
                    }));
                }
                else if (data) {
                    args.data = { id: data.id ?? uuidv7(), ...data };
                }
                return query(args);
            },
        },
    },
});
//# sourceMappingURL=extension.js.map