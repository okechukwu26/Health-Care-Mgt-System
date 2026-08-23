import { customAlphabet } from "nanoid";
const nanoid = customAlphabet("ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", 6);
export function generateEmployeeNo(prefix = "EMP") {
    return `${prefix}-${nanoid()}`; // e.g. EMP-A3X9K2
}
//# sourceMappingURL=staffProfile.employeeNo.js.map