import { ZodError } from "zod";
import { BadRequestError } from "../../errors";
export const validate = (schemas) => {
    return (req, res, next) => {
        try {
            if (schemas.body) {
                req.body = schemas.body.parse(req.body);
            }
            if (schemas.query) {
                console.log(schemas);
                req.query = schemas.query.parse(req.query);
            }
            if (schemas.params) {
                req.params = schemas.params.parse(req.params);
            }
            next();
        }
        catch (err) {
            if (err instanceof ZodError) {
                const formatted = err.issues.map((issue) => ({
                    path: issue.path.join("."),
                    message: issue.message,
                }));
                const message = formatted[0];
                return next(new BadRequestError(`${message?.path} ${message?.message}`));
            }
            next(err);
        }
    };
};
//# sourceMappingURL=validate.js.map