import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../models";
import { type PrismaClient } from "./class";
export type * from '../models';
export type DMMF = typeof runtime.DMMF;
export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>;
/**
 * Prisma Errors
 */
export declare const PrismaClientKnownRequestError: typeof runtime.PrismaClientKnownRequestError;
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export declare const PrismaClientUnknownRequestError: typeof runtime.PrismaClientUnknownRequestError;
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export declare const PrismaClientRustPanicError: typeof runtime.PrismaClientRustPanicError;
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export declare const PrismaClientInitializationError: typeof runtime.PrismaClientInitializationError;
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export declare const PrismaClientValidationError: typeof runtime.PrismaClientValidationError;
export type PrismaClientValidationError = runtime.PrismaClientValidationError;
/**
 * Re-export of sql-template-tag
 */
export declare const sql: typeof runtime.sqltag;
export declare const empty: runtime.Sql;
export declare const join: typeof runtime.join;
export declare const raw: typeof runtime.raw;
export declare const Sql: typeof runtime.Sql;
export type Sql = runtime.Sql;
/**
 * Decimal.js
 */
export declare const Decimal: typeof runtime.Decimal;
export type Decimal = runtime.Decimal;
export type DecimalJsLike = runtime.DecimalJsLike;
/**
* Extensions
*/
export type Extension = runtime.Types.Extensions.UserArgs;
export declare const getExtensionContext: typeof runtime.Extensions.getExtensionContext;
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>;
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>;
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>;
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>;
export type PrismaVersion = {
    client: string;
    engine: string;
};
/**
 * Prisma Client JS version: 7.7.0
 * Query Engine version: 75cbdc1eb7150937890ad5465d861175c6624711
 */
export declare const prismaVersion: PrismaVersion;
/**
 * Utility Types
 */
export type Bytes = runtime.Bytes;
export type JsonObject = runtime.JsonObject;
export type JsonArray = runtime.JsonArray;
export type JsonValue = runtime.JsonValue;
export type InputJsonObject = runtime.InputJsonObject;
export type InputJsonArray = runtime.InputJsonArray;
export type InputJsonValue = runtime.InputJsonValue;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
/**
 * Helper for filtering JSON entries that have `null` on the database (empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const DbNull: runtime.DbNullClass;
/**
 * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const JsonNull: runtime.JsonNullClass;
/**
 * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const AnyNull: runtime.AnyNullClass;
type SelectAndInclude = {
    select: any;
    include: any;
};
type SelectAndOmit = {
    select: any;
    omit: any;
};
/**
 * From T, pick a set of properties whose keys are in the union K
 */
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};
export type Enumerable<T> = T | Array<T>;
/**
 * Subset
 * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
 */
export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
};
/**
 * SelectSubset
 * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
 * Additionally, it validates, if both select and include are present. If the case, it errors.
 */
export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & (T extends SelectAndInclude ? 'Please either choose `select` or `include`.' : T extends SelectAndOmit ? 'Please either choose `select` or `omit`.' : {});
/**
 * Subset + Intersection
 * @desc From `T` pick properties that exist in `U` and intersect `K`
 */
export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & K;
type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
/**
 * XOR is needed to have a real mutually exclusive union type
 * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
 */
export type XOR<T, U> = T extends object ? U extends object ? (Without<T, U> & U) | (Without<U, T> & T) : U : T;
/**
 * Is T a Record?
 */
type IsObject<T extends any> = T extends Array<any> ? False : T extends Date ? False : T extends Uint8Array ? False : T extends BigInt ? False : T extends object ? True : False;
/**
 * If it's T[], return T
 */
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;
/**
 * From ts-toolbelt
 */
type __Either<O extends object, K extends Key> = Omit<O, K> & {
    [P in K]: Prisma__Pick<O, P & keyof O>;
}[K];
type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;
type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>;
type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
}[strict];
export type Either<O extends object, K extends Key, strict extends Boolean = 1> = O extends unknown ? _Either<O, K, strict> : never;
export type Union = any;
export type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
} & {};
/** Helper Types for "Merge" **/
export type IntersectOf<U extends Union> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};
type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;
type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];
export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
} & {};
export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
} & {};
type _Record<K extends keyof any, T> = {
    [P in K]: T;
};
type NoExpand<T> = T extends unknown ? T : never;
export type AtLeast<O extends object, K extends string> = NoExpand<O extends unknown ? (K extends keyof O ? {
    [P in K]: O[P];
} & O : O) | ({
    [P in keyof O as P extends K ? P : never]-?: O[P];
} & O) : never>;
type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;
export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
/** End Helper Types for "Merge" **/
export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;
export type Boolean = True | False;
export type True = 1;
export type False = 0;
export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
}[B];
export type Extends<A1 extends any, A2 extends any> = [A1] extends [never] ? 0 : A1 extends A2 ? 1 : 0;
export type Has<U extends Union, U1 extends Union> = Not<Extends<Exclude<U1, U>, U1>>;
export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[B1][B2];
export type Keys<U extends Union> = U extends unknown ? keyof U : never;
export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O ? O[P] : never;
} : never;
type FieldPaths<T, U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>> = IsObject<T> extends True ? U : T;
export type GetHavingFields<T> = {
    [K in keyof T]: Or<Or<Extends<'OR', K>, Extends<'AND', K>>, Extends<'NOT', K>> extends True ? T[K] extends infer TK ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never> : never : {} extends FieldPaths<T[K]> ? never : K;
}[keyof T];
/**
 * Convert tuple to union
 */
type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;
/**
 * Like `Pick`, but additionally can also accept an array of keys
 */
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>;
/**
 * Exclude all keys with underscores
 */
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T;
export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;
type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>;
export declare const ModelName: {
    readonly Membership: 'Membership';
    readonly MembershipRole: 'MembershipRole';
    readonly MembershipInvite: 'MembershipInvite';
    readonly MembershipInviteRole: 'MembershipInviteRole';
    readonly Otp: 'Otp';
    readonly RolePermission: 'RolePermission';
    readonly Permission: 'Permission';
    readonly Role: 'Role';
    readonly User: 'User';
    readonly Session: 'Session';
    readonly Admission: 'Admission';
    readonly Appointment: 'Appointment';
    readonly Diagnoses: 'Diagnoses';
    readonly Encounter: 'Encounter';
    readonly Prescription: 'Prescription';
    readonly PrescriptionItem: 'PrescriptionItem';
    readonly QueueSequence: 'QueueSequence';
    readonly VitalSign: 'VitalSign';
    readonly Invoice: 'Invoice';
    readonly InvoiceItem: 'InvoiceItem';
    readonly Payment: 'Payment';
    readonly InventoryItem: 'InventoryItem';
    readonly StockMovement: 'StockMovement';
    readonly LabOrder: 'LabOrder';
    readonly LabOrderItem: 'LabOrderItem';
    readonly LabTestCatalog: 'LabTestCatalog';
    readonly Department: 'Department';
    readonly Location: 'Location';
    readonly Room: 'Room';
    readonly Bed: 'Bed';
    readonly StaffProfile: 'StaffProfile';
    readonly StaffAssignment: 'StaffAssignment';
    readonly Ward: 'Ward';
    readonly Allergy: 'Allergy';
    readonly EmergencyContact: 'EmergencyContact';
    readonly InsurancePolicy: 'InsurancePolicy';
    readonly Patient: 'Patient';
    readonly DispenseRecord: 'DispenseRecord';
    readonly DispenseItem: 'DispenseItem';
    readonly Medication: 'Medication';
    readonly RadiologyOrder: 'RadiologyOrder';
    readonly RadiologyOrderItem: 'RadiologyOrderItem';
    readonly RadiologyTestCatalog: 'RadiologyTestCatalog';
    readonly AuditLog: 'AuditLog';
    readonly Notification: 'Notification';
    readonly FileAttachment: 'FileAttachment';
    readonly TenantSetting: 'TenantSetting';
    readonly SubscriptionPlan: 'SubscriptionPlan';
    readonly PlanPrice: 'PlanPrice';
    readonly PlanPriceProvider: 'PlanPriceProvider';
    readonly PlanLimit: 'PlanLimit';
    readonly PlanFeature: 'PlanFeature';
    readonly TenantSubscription: 'TenantSubscription';
    readonly SubscriptionProvider: 'SubscriptionProvider';
    readonly PaymentWebhookEvent: 'PaymentWebhookEvent';
    readonly TenantSubscriptionEvent: 'TenantSubscriptionEvent';
    readonly Tenant: 'Tenant';
    readonly MrnSequence: 'MrnSequence';
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{
    extArgs: runtime.Types.Extensions.InternalArgs;
}, runtime.Types.Utils.Record<string, any>> {
    returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>;
}
export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
        omit: GlobalOmitOptions;
    };
    meta: {
        modelProps: "membership" | "membershipRole" | "membershipInvite" | "membershipInviteRole" | "otp" | "rolePermission" | "permission" | "role" | "user" | "session" | "admission" | "appointment" | "diagnoses" | "encounter" | "prescription" | "prescriptionItem" | "queueSequence" | "vitalSign" | "invoice" | "invoiceItem" | "payment" | "inventoryItem" | "stockMovement" | "labOrder" | "labOrderItem" | "labTestCatalog" | "department" | "location" | "room" | "bed" | "staffProfile" | "staffAssignment" | "ward" | "allergy" | "emergencyContact" | "insurancePolicy" | "patient" | "dispenseRecord" | "dispenseItem" | "medication" | "radiologyOrder" | "radiologyOrderItem" | "radiologyTestCatalog" | "auditLog" | "notification" | "fileAttachment" | "tenantSetting" | "subscriptionPlan" | "planPrice" | "planPriceProvider" | "planLimit" | "planFeature" | "tenantSubscription" | "subscriptionProvider" | "paymentWebhookEvent" | "tenantSubscriptionEvent" | "tenant" | "mrnSequence";
        txIsolationLevel: TransactionIsolationLevel;
    };
    model: {
        Membership: {
            payload: Prisma.$MembershipPayload<ExtArgs>;
            fields: Prisma.MembershipFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MembershipFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MembershipFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipPayload>;
                };
                findFirst: {
                    args: Prisma.MembershipFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MembershipFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipPayload>;
                };
                findMany: {
                    args: Prisma.MembershipFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipPayload>[];
                };
                create: {
                    args: Prisma.MembershipCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipPayload>;
                };
                createMany: {
                    args: Prisma.MembershipCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.MembershipDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipPayload>;
                };
                update: {
                    args: Prisma.MembershipUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipPayload>;
                };
                deleteMany: {
                    args: Prisma.MembershipDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MembershipUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.MembershipUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipPayload>;
                };
                aggregate: {
                    args: Prisma.MembershipAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMembership>;
                };
                groupBy: {
                    args: Prisma.MembershipGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MembershipGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MembershipCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MembershipCountAggregateOutputType> | number;
                };
            };
        };
        MembershipRole: {
            payload: Prisma.$MembershipRolePayload<ExtArgs>;
            fields: Prisma.MembershipRoleFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MembershipRoleFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipRolePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MembershipRoleFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipRolePayload>;
                };
                findFirst: {
                    args: Prisma.MembershipRoleFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipRolePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MembershipRoleFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipRolePayload>;
                };
                findMany: {
                    args: Prisma.MembershipRoleFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipRolePayload>[];
                };
                create: {
                    args: Prisma.MembershipRoleCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipRolePayload>;
                };
                createMany: {
                    args: Prisma.MembershipRoleCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.MembershipRoleDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipRolePayload>;
                };
                update: {
                    args: Prisma.MembershipRoleUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipRolePayload>;
                };
                deleteMany: {
                    args: Prisma.MembershipRoleDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MembershipRoleUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.MembershipRoleUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipRolePayload>;
                };
                aggregate: {
                    args: Prisma.MembershipRoleAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMembershipRole>;
                };
                groupBy: {
                    args: Prisma.MembershipRoleGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MembershipRoleGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MembershipRoleCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MembershipRoleCountAggregateOutputType> | number;
                };
            };
        };
        MembershipInvite: {
            payload: Prisma.$MembershipInvitePayload<ExtArgs>;
            fields: Prisma.MembershipInviteFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MembershipInviteFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipInvitePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MembershipInviteFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipInvitePayload>;
                };
                findFirst: {
                    args: Prisma.MembershipInviteFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipInvitePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MembershipInviteFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipInvitePayload>;
                };
                findMany: {
                    args: Prisma.MembershipInviteFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipInvitePayload>[];
                };
                create: {
                    args: Prisma.MembershipInviteCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipInvitePayload>;
                };
                createMany: {
                    args: Prisma.MembershipInviteCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.MembershipInviteDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipInvitePayload>;
                };
                update: {
                    args: Prisma.MembershipInviteUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipInvitePayload>;
                };
                deleteMany: {
                    args: Prisma.MembershipInviteDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MembershipInviteUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.MembershipInviteUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipInvitePayload>;
                };
                aggregate: {
                    args: Prisma.MembershipInviteAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMembershipInvite>;
                };
                groupBy: {
                    args: Prisma.MembershipInviteGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MembershipInviteGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MembershipInviteCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MembershipInviteCountAggregateOutputType> | number;
                };
            };
        };
        MembershipInviteRole: {
            payload: Prisma.$MembershipInviteRolePayload<ExtArgs>;
            fields: Prisma.MembershipInviteRoleFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MembershipInviteRoleFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipInviteRolePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MembershipInviteRoleFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipInviteRolePayload>;
                };
                findFirst: {
                    args: Prisma.MembershipInviteRoleFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipInviteRolePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MembershipInviteRoleFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipInviteRolePayload>;
                };
                findMany: {
                    args: Prisma.MembershipInviteRoleFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipInviteRolePayload>[];
                };
                create: {
                    args: Prisma.MembershipInviteRoleCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipInviteRolePayload>;
                };
                createMany: {
                    args: Prisma.MembershipInviteRoleCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.MembershipInviteRoleDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipInviteRolePayload>;
                };
                update: {
                    args: Prisma.MembershipInviteRoleUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipInviteRolePayload>;
                };
                deleteMany: {
                    args: Prisma.MembershipInviteRoleDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MembershipInviteRoleUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.MembershipInviteRoleUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MembershipInviteRolePayload>;
                };
                aggregate: {
                    args: Prisma.MembershipInviteRoleAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMembershipInviteRole>;
                };
                groupBy: {
                    args: Prisma.MembershipInviteRoleGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MembershipInviteRoleGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MembershipInviteRoleCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MembershipInviteRoleCountAggregateOutputType> | number;
                };
            };
        };
        Otp: {
            payload: Prisma.$OtpPayload<ExtArgs>;
            fields: Prisma.OtpFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.OtpFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OtpPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.OtpFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OtpPayload>;
                };
                findFirst: {
                    args: Prisma.OtpFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OtpPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.OtpFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OtpPayload>;
                };
                findMany: {
                    args: Prisma.OtpFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OtpPayload>[];
                };
                create: {
                    args: Prisma.OtpCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OtpPayload>;
                };
                createMany: {
                    args: Prisma.OtpCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.OtpDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OtpPayload>;
                };
                update: {
                    args: Prisma.OtpUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OtpPayload>;
                };
                deleteMany: {
                    args: Prisma.OtpDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.OtpUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.OtpUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OtpPayload>;
                };
                aggregate: {
                    args: Prisma.OtpAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateOtp>;
                };
                groupBy: {
                    args: Prisma.OtpGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.OtpGroupByOutputType>[];
                };
                count: {
                    args: Prisma.OtpCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.OtpCountAggregateOutputType> | number;
                };
            };
        };
        RolePermission: {
            payload: Prisma.$RolePermissionPayload<ExtArgs>;
            fields: Prisma.RolePermissionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RolePermissionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePermissionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RolePermissionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePermissionPayload>;
                };
                findFirst: {
                    args: Prisma.RolePermissionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePermissionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RolePermissionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePermissionPayload>;
                };
                findMany: {
                    args: Prisma.RolePermissionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePermissionPayload>[];
                };
                create: {
                    args: Prisma.RolePermissionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePermissionPayload>;
                };
                createMany: {
                    args: Prisma.RolePermissionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.RolePermissionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePermissionPayload>;
                };
                update: {
                    args: Prisma.RolePermissionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePermissionPayload>;
                };
                deleteMany: {
                    args: Prisma.RolePermissionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RolePermissionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.RolePermissionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePermissionPayload>;
                };
                aggregate: {
                    args: Prisma.RolePermissionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRolePermission>;
                };
                groupBy: {
                    args: Prisma.RolePermissionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RolePermissionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RolePermissionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RolePermissionCountAggregateOutputType> | number;
                };
            };
        };
        Permission: {
            payload: Prisma.$PermissionPayload<ExtArgs>;
            fields: Prisma.PermissionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PermissionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermissionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PermissionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermissionPayload>;
                };
                findFirst: {
                    args: Prisma.PermissionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermissionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PermissionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermissionPayload>;
                };
                findMany: {
                    args: Prisma.PermissionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermissionPayload>[];
                };
                create: {
                    args: Prisma.PermissionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermissionPayload>;
                };
                createMany: {
                    args: Prisma.PermissionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.PermissionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermissionPayload>;
                };
                update: {
                    args: Prisma.PermissionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermissionPayload>;
                };
                deleteMany: {
                    args: Prisma.PermissionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PermissionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.PermissionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermissionPayload>;
                };
                aggregate: {
                    args: Prisma.PermissionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePermission>;
                };
                groupBy: {
                    args: Prisma.PermissionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PermissionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PermissionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PermissionCountAggregateOutputType> | number;
                };
            };
        };
        Role: {
            payload: Prisma.$RolePayload<ExtArgs>;
            fields: Prisma.RoleFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RoleFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RoleFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePayload>;
                };
                findFirst: {
                    args: Prisma.RoleFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RoleFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePayload>;
                };
                findMany: {
                    args: Prisma.RoleFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePayload>[];
                };
                create: {
                    args: Prisma.RoleCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePayload>;
                };
                createMany: {
                    args: Prisma.RoleCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.RoleDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePayload>;
                };
                update: {
                    args: Prisma.RoleUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePayload>;
                };
                deleteMany: {
                    args: Prisma.RoleDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RoleUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.RoleUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePayload>;
                };
                aggregate: {
                    args: Prisma.RoleAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRole>;
                };
                groupBy: {
                    args: Prisma.RoleGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RoleGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RoleCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RoleCountAggregateOutputType> | number;
                };
            };
        };
        User: {
            payload: Prisma.$UserPayload<ExtArgs>;
            fields: Prisma.UserFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.UserFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                findFirst: {
                    args: Prisma.UserFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                findMany: {
                    args: Prisma.UserFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>[];
                };
                create: {
                    args: Prisma.UserCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                createMany: {
                    args: Prisma.UserCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.UserDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                update: {
                    args: Prisma.UserUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                deleteMany: {
                    args: Prisma.UserDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.UserUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.UserUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                aggregate: {
                    args: Prisma.UserAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUser>;
                };
                groupBy: {
                    args: Prisma.UserGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UserGroupByOutputType>[];
                };
                count: {
                    args: Prisma.UserCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UserCountAggregateOutputType> | number;
                };
            };
        };
        Session: {
            payload: Prisma.$SessionPayload<ExtArgs>;
            fields: Prisma.SessionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.SessionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.SessionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionPayload>;
                };
                findFirst: {
                    args: Prisma.SessionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.SessionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionPayload>;
                };
                findMany: {
                    args: Prisma.SessionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionPayload>[];
                };
                create: {
                    args: Prisma.SessionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionPayload>;
                };
                createMany: {
                    args: Prisma.SessionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.SessionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionPayload>;
                };
                update: {
                    args: Prisma.SessionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionPayload>;
                };
                deleteMany: {
                    args: Prisma.SessionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.SessionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.SessionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionPayload>;
                };
                aggregate: {
                    args: Prisma.SessionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSession>;
                };
                groupBy: {
                    args: Prisma.SessionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SessionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.SessionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SessionCountAggregateOutputType> | number;
                };
            };
        };
        Admission: {
            payload: Prisma.$AdmissionPayload<ExtArgs>;
            fields: Prisma.AdmissionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AdmissionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdmissionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AdmissionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdmissionPayload>;
                };
                findFirst: {
                    args: Prisma.AdmissionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdmissionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AdmissionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdmissionPayload>;
                };
                findMany: {
                    args: Prisma.AdmissionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdmissionPayload>[];
                };
                create: {
                    args: Prisma.AdmissionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdmissionPayload>;
                };
                createMany: {
                    args: Prisma.AdmissionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.AdmissionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdmissionPayload>;
                };
                update: {
                    args: Prisma.AdmissionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdmissionPayload>;
                };
                deleteMany: {
                    args: Prisma.AdmissionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AdmissionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.AdmissionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdmissionPayload>;
                };
                aggregate: {
                    args: Prisma.AdmissionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAdmission>;
                };
                groupBy: {
                    args: Prisma.AdmissionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AdmissionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AdmissionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AdmissionCountAggregateOutputType> | number;
                };
            };
        };
        Appointment: {
            payload: Prisma.$AppointmentPayload<ExtArgs>;
            fields: Prisma.AppointmentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AppointmentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AppointmentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AppointmentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AppointmentPayload>;
                };
                findFirst: {
                    args: Prisma.AppointmentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AppointmentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AppointmentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AppointmentPayload>;
                };
                findMany: {
                    args: Prisma.AppointmentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AppointmentPayload>[];
                };
                create: {
                    args: Prisma.AppointmentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AppointmentPayload>;
                };
                createMany: {
                    args: Prisma.AppointmentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.AppointmentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AppointmentPayload>;
                };
                update: {
                    args: Prisma.AppointmentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AppointmentPayload>;
                };
                deleteMany: {
                    args: Prisma.AppointmentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AppointmentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.AppointmentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AppointmentPayload>;
                };
                aggregate: {
                    args: Prisma.AppointmentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAppointment>;
                };
                groupBy: {
                    args: Prisma.AppointmentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AppointmentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AppointmentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AppointmentCountAggregateOutputType> | number;
                };
            };
        };
        Diagnoses: {
            payload: Prisma.$DiagnosesPayload<ExtArgs>;
            fields: Prisma.DiagnosesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.DiagnosesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DiagnosesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.DiagnosesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DiagnosesPayload>;
                };
                findFirst: {
                    args: Prisma.DiagnosesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DiagnosesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.DiagnosesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DiagnosesPayload>;
                };
                findMany: {
                    args: Prisma.DiagnosesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DiagnosesPayload>[];
                };
                create: {
                    args: Prisma.DiagnosesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DiagnosesPayload>;
                };
                createMany: {
                    args: Prisma.DiagnosesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.DiagnosesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DiagnosesPayload>;
                };
                update: {
                    args: Prisma.DiagnosesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DiagnosesPayload>;
                };
                deleteMany: {
                    args: Prisma.DiagnosesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.DiagnosesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.DiagnosesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DiagnosesPayload>;
                };
                aggregate: {
                    args: Prisma.DiagnosesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateDiagnoses>;
                };
                groupBy: {
                    args: Prisma.DiagnosesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DiagnosesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.DiagnosesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DiagnosesCountAggregateOutputType> | number;
                };
            };
        };
        Encounter: {
            payload: Prisma.$EncounterPayload<ExtArgs>;
            fields: Prisma.EncounterFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.EncounterFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EncounterPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.EncounterFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EncounterPayload>;
                };
                findFirst: {
                    args: Prisma.EncounterFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EncounterPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.EncounterFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EncounterPayload>;
                };
                findMany: {
                    args: Prisma.EncounterFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EncounterPayload>[];
                };
                create: {
                    args: Prisma.EncounterCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EncounterPayload>;
                };
                createMany: {
                    args: Prisma.EncounterCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.EncounterDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EncounterPayload>;
                };
                update: {
                    args: Prisma.EncounterUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EncounterPayload>;
                };
                deleteMany: {
                    args: Prisma.EncounterDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.EncounterUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.EncounterUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EncounterPayload>;
                };
                aggregate: {
                    args: Prisma.EncounterAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEncounter>;
                };
                groupBy: {
                    args: Prisma.EncounterGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EncounterGroupByOutputType>[];
                };
                count: {
                    args: Prisma.EncounterCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EncounterCountAggregateOutputType> | number;
                };
            };
        };
        Prescription: {
            payload: Prisma.$PrescriptionPayload<ExtArgs>;
            fields: Prisma.PrescriptionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PrescriptionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrescriptionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PrescriptionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrescriptionPayload>;
                };
                findFirst: {
                    args: Prisma.PrescriptionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrescriptionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PrescriptionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrescriptionPayload>;
                };
                findMany: {
                    args: Prisma.PrescriptionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrescriptionPayload>[];
                };
                create: {
                    args: Prisma.PrescriptionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrescriptionPayload>;
                };
                createMany: {
                    args: Prisma.PrescriptionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.PrescriptionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrescriptionPayload>;
                };
                update: {
                    args: Prisma.PrescriptionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrescriptionPayload>;
                };
                deleteMany: {
                    args: Prisma.PrescriptionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PrescriptionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.PrescriptionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrescriptionPayload>;
                };
                aggregate: {
                    args: Prisma.PrescriptionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePrescription>;
                };
                groupBy: {
                    args: Prisma.PrescriptionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PrescriptionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PrescriptionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PrescriptionCountAggregateOutputType> | number;
                };
            };
        };
        PrescriptionItem: {
            payload: Prisma.$PrescriptionItemPayload<ExtArgs>;
            fields: Prisma.PrescriptionItemFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PrescriptionItemFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrescriptionItemPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PrescriptionItemFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrescriptionItemPayload>;
                };
                findFirst: {
                    args: Prisma.PrescriptionItemFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrescriptionItemPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PrescriptionItemFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrescriptionItemPayload>;
                };
                findMany: {
                    args: Prisma.PrescriptionItemFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrescriptionItemPayload>[];
                };
                create: {
                    args: Prisma.PrescriptionItemCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrescriptionItemPayload>;
                };
                createMany: {
                    args: Prisma.PrescriptionItemCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.PrescriptionItemDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrescriptionItemPayload>;
                };
                update: {
                    args: Prisma.PrescriptionItemUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrescriptionItemPayload>;
                };
                deleteMany: {
                    args: Prisma.PrescriptionItemDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PrescriptionItemUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.PrescriptionItemUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PrescriptionItemPayload>;
                };
                aggregate: {
                    args: Prisma.PrescriptionItemAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePrescriptionItem>;
                };
                groupBy: {
                    args: Prisma.PrescriptionItemGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PrescriptionItemGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PrescriptionItemCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PrescriptionItemCountAggregateOutputType> | number;
                };
            };
        };
        QueueSequence: {
            payload: Prisma.$QueueSequencePayload<ExtArgs>;
            fields: Prisma.QueueSequenceFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.QueueSequenceFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QueueSequencePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.QueueSequenceFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QueueSequencePayload>;
                };
                findFirst: {
                    args: Prisma.QueueSequenceFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QueueSequencePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.QueueSequenceFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QueueSequencePayload>;
                };
                findMany: {
                    args: Prisma.QueueSequenceFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QueueSequencePayload>[];
                };
                create: {
                    args: Prisma.QueueSequenceCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QueueSequencePayload>;
                };
                createMany: {
                    args: Prisma.QueueSequenceCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.QueueSequenceDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QueueSequencePayload>;
                };
                update: {
                    args: Prisma.QueueSequenceUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QueueSequencePayload>;
                };
                deleteMany: {
                    args: Prisma.QueueSequenceDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.QueueSequenceUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.QueueSequenceUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QueueSequencePayload>;
                };
                aggregate: {
                    args: Prisma.QueueSequenceAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateQueueSequence>;
                };
                groupBy: {
                    args: Prisma.QueueSequenceGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.QueueSequenceGroupByOutputType>[];
                };
                count: {
                    args: Prisma.QueueSequenceCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.QueueSequenceCountAggregateOutputType> | number;
                };
            };
        };
        VitalSign: {
            payload: Prisma.$VitalSignPayload<ExtArgs>;
            fields: Prisma.VitalSignFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.VitalSignFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VitalSignPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.VitalSignFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VitalSignPayload>;
                };
                findFirst: {
                    args: Prisma.VitalSignFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VitalSignPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.VitalSignFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VitalSignPayload>;
                };
                findMany: {
                    args: Prisma.VitalSignFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VitalSignPayload>[];
                };
                create: {
                    args: Prisma.VitalSignCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VitalSignPayload>;
                };
                createMany: {
                    args: Prisma.VitalSignCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.VitalSignDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VitalSignPayload>;
                };
                update: {
                    args: Prisma.VitalSignUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VitalSignPayload>;
                };
                deleteMany: {
                    args: Prisma.VitalSignDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.VitalSignUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.VitalSignUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VitalSignPayload>;
                };
                aggregate: {
                    args: Prisma.VitalSignAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateVitalSign>;
                };
                groupBy: {
                    args: Prisma.VitalSignGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.VitalSignGroupByOutputType>[];
                };
                count: {
                    args: Prisma.VitalSignCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.VitalSignCountAggregateOutputType> | number;
                };
            };
        };
        Invoice: {
            payload: Prisma.$InvoicePayload<ExtArgs>;
            fields: Prisma.InvoiceFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.InvoiceFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoicePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.InvoiceFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoicePayload>;
                };
                findFirst: {
                    args: Prisma.InvoiceFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoicePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.InvoiceFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoicePayload>;
                };
                findMany: {
                    args: Prisma.InvoiceFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoicePayload>[];
                };
                create: {
                    args: Prisma.InvoiceCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoicePayload>;
                };
                createMany: {
                    args: Prisma.InvoiceCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.InvoiceDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoicePayload>;
                };
                update: {
                    args: Prisma.InvoiceUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoicePayload>;
                };
                deleteMany: {
                    args: Prisma.InvoiceDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.InvoiceUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.InvoiceUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoicePayload>;
                };
                aggregate: {
                    args: Prisma.InvoiceAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateInvoice>;
                };
                groupBy: {
                    args: Prisma.InvoiceGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.InvoiceGroupByOutputType>[];
                };
                count: {
                    args: Prisma.InvoiceCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.InvoiceCountAggregateOutputType> | number;
                };
            };
        };
        InvoiceItem: {
            payload: Prisma.$InvoiceItemPayload<ExtArgs>;
            fields: Prisma.InvoiceItemFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.InvoiceItemFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoiceItemPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.InvoiceItemFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoiceItemPayload>;
                };
                findFirst: {
                    args: Prisma.InvoiceItemFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoiceItemPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.InvoiceItemFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoiceItemPayload>;
                };
                findMany: {
                    args: Prisma.InvoiceItemFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoiceItemPayload>[];
                };
                create: {
                    args: Prisma.InvoiceItemCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoiceItemPayload>;
                };
                createMany: {
                    args: Prisma.InvoiceItemCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.InvoiceItemDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoiceItemPayload>;
                };
                update: {
                    args: Prisma.InvoiceItemUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoiceItemPayload>;
                };
                deleteMany: {
                    args: Prisma.InvoiceItemDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.InvoiceItemUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.InvoiceItemUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoiceItemPayload>;
                };
                aggregate: {
                    args: Prisma.InvoiceItemAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateInvoiceItem>;
                };
                groupBy: {
                    args: Prisma.InvoiceItemGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.InvoiceItemGroupByOutputType>[];
                };
                count: {
                    args: Prisma.InvoiceItemCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.InvoiceItemCountAggregateOutputType> | number;
                };
            };
        };
        Payment: {
            payload: Prisma.$PaymentPayload<ExtArgs>;
            fields: Prisma.PaymentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PaymentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PaymentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>;
                };
                findFirst: {
                    args: Prisma.PaymentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PaymentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>;
                };
                findMany: {
                    args: Prisma.PaymentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>[];
                };
                create: {
                    args: Prisma.PaymentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>;
                };
                createMany: {
                    args: Prisma.PaymentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.PaymentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>;
                };
                update: {
                    args: Prisma.PaymentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>;
                };
                deleteMany: {
                    args: Prisma.PaymentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PaymentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.PaymentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>;
                };
                aggregate: {
                    args: Prisma.PaymentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePayment>;
                };
                groupBy: {
                    args: Prisma.PaymentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PaymentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PaymentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PaymentCountAggregateOutputType> | number;
                };
            };
        };
        InventoryItem: {
            payload: Prisma.$InventoryItemPayload<ExtArgs>;
            fields: Prisma.InventoryItemFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.InventoryItemFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InventoryItemPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.InventoryItemFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InventoryItemPayload>;
                };
                findFirst: {
                    args: Prisma.InventoryItemFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InventoryItemPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.InventoryItemFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InventoryItemPayload>;
                };
                findMany: {
                    args: Prisma.InventoryItemFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InventoryItemPayload>[];
                };
                create: {
                    args: Prisma.InventoryItemCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InventoryItemPayload>;
                };
                createMany: {
                    args: Prisma.InventoryItemCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.InventoryItemDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InventoryItemPayload>;
                };
                update: {
                    args: Prisma.InventoryItemUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InventoryItemPayload>;
                };
                deleteMany: {
                    args: Prisma.InventoryItemDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.InventoryItemUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.InventoryItemUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InventoryItemPayload>;
                };
                aggregate: {
                    args: Prisma.InventoryItemAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateInventoryItem>;
                };
                groupBy: {
                    args: Prisma.InventoryItemGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.InventoryItemGroupByOutputType>[];
                };
                count: {
                    args: Prisma.InventoryItemCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.InventoryItemCountAggregateOutputType> | number;
                };
            };
        };
        StockMovement: {
            payload: Prisma.$StockMovementPayload<ExtArgs>;
            fields: Prisma.StockMovementFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.StockMovementFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StockMovementPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.StockMovementFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StockMovementPayload>;
                };
                findFirst: {
                    args: Prisma.StockMovementFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StockMovementPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.StockMovementFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StockMovementPayload>;
                };
                findMany: {
                    args: Prisma.StockMovementFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StockMovementPayload>[];
                };
                create: {
                    args: Prisma.StockMovementCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StockMovementPayload>;
                };
                createMany: {
                    args: Prisma.StockMovementCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.StockMovementDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StockMovementPayload>;
                };
                update: {
                    args: Prisma.StockMovementUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StockMovementPayload>;
                };
                deleteMany: {
                    args: Prisma.StockMovementDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.StockMovementUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.StockMovementUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StockMovementPayload>;
                };
                aggregate: {
                    args: Prisma.StockMovementAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateStockMovement>;
                };
                groupBy: {
                    args: Prisma.StockMovementGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.StockMovementGroupByOutputType>[];
                };
                count: {
                    args: Prisma.StockMovementCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.StockMovementCountAggregateOutputType> | number;
                };
            };
        };
        LabOrder: {
            payload: Prisma.$LabOrderPayload<ExtArgs>;
            fields: Prisma.LabOrderFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.LabOrderFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabOrderPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.LabOrderFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabOrderPayload>;
                };
                findFirst: {
                    args: Prisma.LabOrderFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabOrderPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.LabOrderFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabOrderPayload>;
                };
                findMany: {
                    args: Prisma.LabOrderFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabOrderPayload>[];
                };
                create: {
                    args: Prisma.LabOrderCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabOrderPayload>;
                };
                createMany: {
                    args: Prisma.LabOrderCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.LabOrderDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabOrderPayload>;
                };
                update: {
                    args: Prisma.LabOrderUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabOrderPayload>;
                };
                deleteMany: {
                    args: Prisma.LabOrderDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.LabOrderUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.LabOrderUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabOrderPayload>;
                };
                aggregate: {
                    args: Prisma.LabOrderAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateLabOrder>;
                };
                groupBy: {
                    args: Prisma.LabOrderGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LabOrderGroupByOutputType>[];
                };
                count: {
                    args: Prisma.LabOrderCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LabOrderCountAggregateOutputType> | number;
                };
            };
        };
        LabOrderItem: {
            payload: Prisma.$LabOrderItemPayload<ExtArgs>;
            fields: Prisma.LabOrderItemFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.LabOrderItemFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabOrderItemPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.LabOrderItemFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabOrderItemPayload>;
                };
                findFirst: {
                    args: Prisma.LabOrderItemFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabOrderItemPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.LabOrderItemFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabOrderItemPayload>;
                };
                findMany: {
                    args: Prisma.LabOrderItemFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabOrderItemPayload>[];
                };
                create: {
                    args: Prisma.LabOrderItemCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabOrderItemPayload>;
                };
                createMany: {
                    args: Prisma.LabOrderItemCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.LabOrderItemDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabOrderItemPayload>;
                };
                update: {
                    args: Prisma.LabOrderItemUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabOrderItemPayload>;
                };
                deleteMany: {
                    args: Prisma.LabOrderItemDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.LabOrderItemUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.LabOrderItemUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabOrderItemPayload>;
                };
                aggregate: {
                    args: Prisma.LabOrderItemAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateLabOrderItem>;
                };
                groupBy: {
                    args: Prisma.LabOrderItemGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LabOrderItemGroupByOutputType>[];
                };
                count: {
                    args: Prisma.LabOrderItemCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LabOrderItemCountAggregateOutputType> | number;
                };
            };
        };
        LabTestCatalog: {
            payload: Prisma.$LabTestCatalogPayload<ExtArgs>;
            fields: Prisma.LabTestCatalogFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.LabTestCatalogFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabTestCatalogPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.LabTestCatalogFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabTestCatalogPayload>;
                };
                findFirst: {
                    args: Prisma.LabTestCatalogFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabTestCatalogPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.LabTestCatalogFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabTestCatalogPayload>;
                };
                findMany: {
                    args: Prisma.LabTestCatalogFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabTestCatalogPayload>[];
                };
                create: {
                    args: Prisma.LabTestCatalogCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabTestCatalogPayload>;
                };
                createMany: {
                    args: Prisma.LabTestCatalogCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.LabTestCatalogDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabTestCatalogPayload>;
                };
                update: {
                    args: Prisma.LabTestCatalogUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabTestCatalogPayload>;
                };
                deleteMany: {
                    args: Prisma.LabTestCatalogDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.LabTestCatalogUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.LabTestCatalogUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LabTestCatalogPayload>;
                };
                aggregate: {
                    args: Prisma.LabTestCatalogAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateLabTestCatalog>;
                };
                groupBy: {
                    args: Prisma.LabTestCatalogGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LabTestCatalogGroupByOutputType>[];
                };
                count: {
                    args: Prisma.LabTestCatalogCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LabTestCatalogCountAggregateOutputType> | number;
                };
            };
        };
        Department: {
            payload: Prisma.$DepartmentPayload<ExtArgs>;
            fields: Prisma.DepartmentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.DepartmentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepartmentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.DepartmentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepartmentPayload>;
                };
                findFirst: {
                    args: Prisma.DepartmentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepartmentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.DepartmentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepartmentPayload>;
                };
                findMany: {
                    args: Prisma.DepartmentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepartmentPayload>[];
                };
                create: {
                    args: Prisma.DepartmentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepartmentPayload>;
                };
                createMany: {
                    args: Prisma.DepartmentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.DepartmentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepartmentPayload>;
                };
                update: {
                    args: Prisma.DepartmentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepartmentPayload>;
                };
                deleteMany: {
                    args: Prisma.DepartmentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.DepartmentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.DepartmentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepartmentPayload>;
                };
                aggregate: {
                    args: Prisma.DepartmentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateDepartment>;
                };
                groupBy: {
                    args: Prisma.DepartmentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DepartmentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.DepartmentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DepartmentCountAggregateOutputType> | number;
                };
            };
        };
        Location: {
            payload: Prisma.$LocationPayload<ExtArgs>;
            fields: Prisma.LocationFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.LocationFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LocationPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.LocationFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LocationPayload>;
                };
                findFirst: {
                    args: Prisma.LocationFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LocationPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.LocationFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LocationPayload>;
                };
                findMany: {
                    args: Prisma.LocationFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LocationPayload>[];
                };
                create: {
                    args: Prisma.LocationCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LocationPayload>;
                };
                createMany: {
                    args: Prisma.LocationCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.LocationDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LocationPayload>;
                };
                update: {
                    args: Prisma.LocationUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LocationPayload>;
                };
                deleteMany: {
                    args: Prisma.LocationDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.LocationUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.LocationUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LocationPayload>;
                };
                aggregate: {
                    args: Prisma.LocationAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateLocation>;
                };
                groupBy: {
                    args: Prisma.LocationGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LocationGroupByOutputType>[];
                };
                count: {
                    args: Prisma.LocationCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LocationCountAggregateOutputType> | number;
                };
            };
        };
        Room: {
            payload: Prisma.$RoomPayload<ExtArgs>;
            fields: Prisma.RoomFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RoomFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RoomFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomPayload>;
                };
                findFirst: {
                    args: Prisma.RoomFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RoomFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomPayload>;
                };
                findMany: {
                    args: Prisma.RoomFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomPayload>[];
                };
                create: {
                    args: Prisma.RoomCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomPayload>;
                };
                createMany: {
                    args: Prisma.RoomCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.RoomDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomPayload>;
                };
                update: {
                    args: Prisma.RoomUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomPayload>;
                };
                deleteMany: {
                    args: Prisma.RoomDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RoomUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.RoomUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomPayload>;
                };
                aggregate: {
                    args: Prisma.RoomAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRoom>;
                };
                groupBy: {
                    args: Prisma.RoomGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RoomGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RoomCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RoomCountAggregateOutputType> | number;
                };
            };
        };
        Bed: {
            payload: Prisma.$BedPayload<ExtArgs>;
            fields: Prisma.BedFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.BedFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BedPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.BedFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BedPayload>;
                };
                findFirst: {
                    args: Prisma.BedFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BedPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.BedFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BedPayload>;
                };
                findMany: {
                    args: Prisma.BedFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BedPayload>[];
                };
                create: {
                    args: Prisma.BedCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BedPayload>;
                };
                createMany: {
                    args: Prisma.BedCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.BedDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BedPayload>;
                };
                update: {
                    args: Prisma.BedUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BedPayload>;
                };
                deleteMany: {
                    args: Prisma.BedDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.BedUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.BedUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BedPayload>;
                };
                aggregate: {
                    args: Prisma.BedAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateBed>;
                };
                groupBy: {
                    args: Prisma.BedGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BedGroupByOutputType>[];
                };
                count: {
                    args: Prisma.BedCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BedCountAggregateOutputType> | number;
                };
            };
        };
        StaffProfile: {
            payload: Prisma.$StaffProfilePayload<ExtArgs>;
            fields: Prisma.StaffProfileFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.StaffProfileFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StaffProfilePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.StaffProfileFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StaffProfilePayload>;
                };
                findFirst: {
                    args: Prisma.StaffProfileFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StaffProfilePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.StaffProfileFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StaffProfilePayload>;
                };
                findMany: {
                    args: Prisma.StaffProfileFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StaffProfilePayload>[];
                };
                create: {
                    args: Prisma.StaffProfileCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StaffProfilePayload>;
                };
                createMany: {
                    args: Prisma.StaffProfileCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.StaffProfileDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StaffProfilePayload>;
                };
                update: {
                    args: Prisma.StaffProfileUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StaffProfilePayload>;
                };
                deleteMany: {
                    args: Prisma.StaffProfileDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.StaffProfileUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.StaffProfileUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StaffProfilePayload>;
                };
                aggregate: {
                    args: Prisma.StaffProfileAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateStaffProfile>;
                };
                groupBy: {
                    args: Prisma.StaffProfileGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.StaffProfileGroupByOutputType>[];
                };
                count: {
                    args: Prisma.StaffProfileCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.StaffProfileCountAggregateOutputType> | number;
                };
            };
        };
        StaffAssignment: {
            payload: Prisma.$StaffAssignmentPayload<ExtArgs>;
            fields: Prisma.StaffAssignmentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.StaffAssignmentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StaffAssignmentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.StaffAssignmentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StaffAssignmentPayload>;
                };
                findFirst: {
                    args: Prisma.StaffAssignmentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StaffAssignmentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.StaffAssignmentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StaffAssignmentPayload>;
                };
                findMany: {
                    args: Prisma.StaffAssignmentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StaffAssignmentPayload>[];
                };
                create: {
                    args: Prisma.StaffAssignmentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StaffAssignmentPayload>;
                };
                createMany: {
                    args: Prisma.StaffAssignmentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.StaffAssignmentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StaffAssignmentPayload>;
                };
                update: {
                    args: Prisma.StaffAssignmentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StaffAssignmentPayload>;
                };
                deleteMany: {
                    args: Prisma.StaffAssignmentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.StaffAssignmentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.StaffAssignmentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StaffAssignmentPayload>;
                };
                aggregate: {
                    args: Prisma.StaffAssignmentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateStaffAssignment>;
                };
                groupBy: {
                    args: Prisma.StaffAssignmentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.StaffAssignmentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.StaffAssignmentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.StaffAssignmentCountAggregateOutputType> | number;
                };
            };
        };
        Ward: {
            payload: Prisma.$WardPayload<ExtArgs>;
            fields: Prisma.WardFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.WardFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WardPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.WardFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WardPayload>;
                };
                findFirst: {
                    args: Prisma.WardFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WardPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.WardFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WardPayload>;
                };
                findMany: {
                    args: Prisma.WardFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WardPayload>[];
                };
                create: {
                    args: Prisma.WardCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WardPayload>;
                };
                createMany: {
                    args: Prisma.WardCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.WardDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WardPayload>;
                };
                update: {
                    args: Prisma.WardUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WardPayload>;
                };
                deleteMany: {
                    args: Prisma.WardDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.WardUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.WardUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WardPayload>;
                };
                aggregate: {
                    args: Prisma.WardAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateWard>;
                };
                groupBy: {
                    args: Prisma.WardGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.WardGroupByOutputType>[];
                };
                count: {
                    args: Prisma.WardCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.WardCountAggregateOutputType> | number;
                };
            };
        };
        Allergy: {
            payload: Prisma.$AllergyPayload<ExtArgs>;
            fields: Prisma.AllergyFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AllergyFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AllergyPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AllergyFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AllergyPayload>;
                };
                findFirst: {
                    args: Prisma.AllergyFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AllergyPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AllergyFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AllergyPayload>;
                };
                findMany: {
                    args: Prisma.AllergyFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AllergyPayload>[];
                };
                create: {
                    args: Prisma.AllergyCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AllergyPayload>;
                };
                createMany: {
                    args: Prisma.AllergyCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.AllergyDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AllergyPayload>;
                };
                update: {
                    args: Prisma.AllergyUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AllergyPayload>;
                };
                deleteMany: {
                    args: Prisma.AllergyDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AllergyUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.AllergyUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AllergyPayload>;
                };
                aggregate: {
                    args: Prisma.AllergyAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAllergy>;
                };
                groupBy: {
                    args: Prisma.AllergyGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AllergyGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AllergyCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AllergyCountAggregateOutputType> | number;
                };
            };
        };
        EmergencyContact: {
            payload: Prisma.$EmergencyContactPayload<ExtArgs>;
            fields: Prisma.EmergencyContactFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.EmergencyContactFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmergencyContactPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.EmergencyContactFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmergencyContactPayload>;
                };
                findFirst: {
                    args: Prisma.EmergencyContactFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmergencyContactPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.EmergencyContactFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmergencyContactPayload>;
                };
                findMany: {
                    args: Prisma.EmergencyContactFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmergencyContactPayload>[];
                };
                create: {
                    args: Prisma.EmergencyContactCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmergencyContactPayload>;
                };
                createMany: {
                    args: Prisma.EmergencyContactCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.EmergencyContactDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmergencyContactPayload>;
                };
                update: {
                    args: Prisma.EmergencyContactUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmergencyContactPayload>;
                };
                deleteMany: {
                    args: Prisma.EmergencyContactDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.EmergencyContactUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.EmergencyContactUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmergencyContactPayload>;
                };
                aggregate: {
                    args: Prisma.EmergencyContactAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEmergencyContact>;
                };
                groupBy: {
                    args: Prisma.EmergencyContactGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EmergencyContactGroupByOutputType>[];
                };
                count: {
                    args: Prisma.EmergencyContactCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EmergencyContactCountAggregateOutputType> | number;
                };
            };
        };
        InsurancePolicy: {
            payload: Prisma.$InsurancePolicyPayload<ExtArgs>;
            fields: Prisma.InsurancePolicyFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.InsurancePolicyFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InsurancePolicyPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.InsurancePolicyFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InsurancePolicyPayload>;
                };
                findFirst: {
                    args: Prisma.InsurancePolicyFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InsurancePolicyPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.InsurancePolicyFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InsurancePolicyPayload>;
                };
                findMany: {
                    args: Prisma.InsurancePolicyFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InsurancePolicyPayload>[];
                };
                create: {
                    args: Prisma.InsurancePolicyCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InsurancePolicyPayload>;
                };
                createMany: {
                    args: Prisma.InsurancePolicyCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.InsurancePolicyDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InsurancePolicyPayload>;
                };
                update: {
                    args: Prisma.InsurancePolicyUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InsurancePolicyPayload>;
                };
                deleteMany: {
                    args: Prisma.InsurancePolicyDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.InsurancePolicyUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.InsurancePolicyUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InsurancePolicyPayload>;
                };
                aggregate: {
                    args: Prisma.InsurancePolicyAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateInsurancePolicy>;
                };
                groupBy: {
                    args: Prisma.InsurancePolicyGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.InsurancePolicyGroupByOutputType>[];
                };
                count: {
                    args: Prisma.InsurancePolicyCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.InsurancePolicyCountAggregateOutputType> | number;
                };
            };
        };
        Patient: {
            payload: Prisma.$PatientPayload<ExtArgs>;
            fields: Prisma.PatientFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PatientFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PatientPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PatientFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PatientPayload>;
                };
                findFirst: {
                    args: Prisma.PatientFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PatientPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PatientFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PatientPayload>;
                };
                findMany: {
                    args: Prisma.PatientFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PatientPayload>[];
                };
                create: {
                    args: Prisma.PatientCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PatientPayload>;
                };
                createMany: {
                    args: Prisma.PatientCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.PatientDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PatientPayload>;
                };
                update: {
                    args: Prisma.PatientUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PatientPayload>;
                };
                deleteMany: {
                    args: Prisma.PatientDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PatientUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.PatientUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PatientPayload>;
                };
                aggregate: {
                    args: Prisma.PatientAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePatient>;
                };
                groupBy: {
                    args: Prisma.PatientGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PatientGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PatientCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PatientCountAggregateOutputType> | number;
                };
            };
        };
        DispenseRecord: {
            payload: Prisma.$DispenseRecordPayload<ExtArgs>;
            fields: Prisma.DispenseRecordFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.DispenseRecordFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DispenseRecordPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.DispenseRecordFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DispenseRecordPayload>;
                };
                findFirst: {
                    args: Prisma.DispenseRecordFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DispenseRecordPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.DispenseRecordFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DispenseRecordPayload>;
                };
                findMany: {
                    args: Prisma.DispenseRecordFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DispenseRecordPayload>[];
                };
                create: {
                    args: Prisma.DispenseRecordCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DispenseRecordPayload>;
                };
                createMany: {
                    args: Prisma.DispenseRecordCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.DispenseRecordDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DispenseRecordPayload>;
                };
                update: {
                    args: Prisma.DispenseRecordUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DispenseRecordPayload>;
                };
                deleteMany: {
                    args: Prisma.DispenseRecordDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.DispenseRecordUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.DispenseRecordUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DispenseRecordPayload>;
                };
                aggregate: {
                    args: Prisma.DispenseRecordAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateDispenseRecord>;
                };
                groupBy: {
                    args: Prisma.DispenseRecordGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DispenseRecordGroupByOutputType>[];
                };
                count: {
                    args: Prisma.DispenseRecordCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DispenseRecordCountAggregateOutputType> | number;
                };
            };
        };
        DispenseItem: {
            payload: Prisma.$DispenseItemPayload<ExtArgs>;
            fields: Prisma.DispenseItemFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.DispenseItemFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DispenseItemPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.DispenseItemFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DispenseItemPayload>;
                };
                findFirst: {
                    args: Prisma.DispenseItemFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DispenseItemPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.DispenseItemFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DispenseItemPayload>;
                };
                findMany: {
                    args: Prisma.DispenseItemFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DispenseItemPayload>[];
                };
                create: {
                    args: Prisma.DispenseItemCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DispenseItemPayload>;
                };
                createMany: {
                    args: Prisma.DispenseItemCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.DispenseItemDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DispenseItemPayload>;
                };
                update: {
                    args: Prisma.DispenseItemUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DispenseItemPayload>;
                };
                deleteMany: {
                    args: Prisma.DispenseItemDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.DispenseItemUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.DispenseItemUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DispenseItemPayload>;
                };
                aggregate: {
                    args: Prisma.DispenseItemAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateDispenseItem>;
                };
                groupBy: {
                    args: Prisma.DispenseItemGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DispenseItemGroupByOutputType>[];
                };
                count: {
                    args: Prisma.DispenseItemCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DispenseItemCountAggregateOutputType> | number;
                };
            };
        };
        Medication: {
            payload: Prisma.$MedicationPayload<ExtArgs>;
            fields: Prisma.MedicationFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MedicationFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MedicationPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MedicationFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MedicationPayload>;
                };
                findFirst: {
                    args: Prisma.MedicationFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MedicationPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MedicationFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MedicationPayload>;
                };
                findMany: {
                    args: Prisma.MedicationFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MedicationPayload>[];
                };
                create: {
                    args: Prisma.MedicationCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MedicationPayload>;
                };
                createMany: {
                    args: Prisma.MedicationCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.MedicationDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MedicationPayload>;
                };
                update: {
                    args: Prisma.MedicationUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MedicationPayload>;
                };
                deleteMany: {
                    args: Prisma.MedicationDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MedicationUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.MedicationUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MedicationPayload>;
                };
                aggregate: {
                    args: Prisma.MedicationAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMedication>;
                };
                groupBy: {
                    args: Prisma.MedicationGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MedicationGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MedicationCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MedicationCountAggregateOutputType> | number;
                };
            };
        };
        RadiologyOrder: {
            payload: Prisma.$RadiologyOrderPayload<ExtArgs>;
            fields: Prisma.RadiologyOrderFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RadiologyOrderFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyOrderPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RadiologyOrderFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyOrderPayload>;
                };
                findFirst: {
                    args: Prisma.RadiologyOrderFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyOrderPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RadiologyOrderFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyOrderPayload>;
                };
                findMany: {
                    args: Prisma.RadiologyOrderFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyOrderPayload>[];
                };
                create: {
                    args: Prisma.RadiologyOrderCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyOrderPayload>;
                };
                createMany: {
                    args: Prisma.RadiologyOrderCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.RadiologyOrderDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyOrderPayload>;
                };
                update: {
                    args: Prisma.RadiologyOrderUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyOrderPayload>;
                };
                deleteMany: {
                    args: Prisma.RadiologyOrderDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RadiologyOrderUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.RadiologyOrderUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyOrderPayload>;
                };
                aggregate: {
                    args: Prisma.RadiologyOrderAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRadiologyOrder>;
                };
                groupBy: {
                    args: Prisma.RadiologyOrderGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RadiologyOrderGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RadiologyOrderCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RadiologyOrderCountAggregateOutputType> | number;
                };
            };
        };
        RadiologyOrderItem: {
            payload: Prisma.$RadiologyOrderItemPayload<ExtArgs>;
            fields: Prisma.RadiologyOrderItemFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RadiologyOrderItemFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyOrderItemPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RadiologyOrderItemFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyOrderItemPayload>;
                };
                findFirst: {
                    args: Prisma.RadiologyOrderItemFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyOrderItemPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RadiologyOrderItemFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyOrderItemPayload>;
                };
                findMany: {
                    args: Prisma.RadiologyOrderItemFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyOrderItemPayload>[];
                };
                create: {
                    args: Prisma.RadiologyOrderItemCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyOrderItemPayload>;
                };
                createMany: {
                    args: Prisma.RadiologyOrderItemCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.RadiologyOrderItemDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyOrderItemPayload>;
                };
                update: {
                    args: Prisma.RadiologyOrderItemUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyOrderItemPayload>;
                };
                deleteMany: {
                    args: Prisma.RadiologyOrderItemDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RadiologyOrderItemUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.RadiologyOrderItemUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyOrderItemPayload>;
                };
                aggregate: {
                    args: Prisma.RadiologyOrderItemAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRadiologyOrderItem>;
                };
                groupBy: {
                    args: Prisma.RadiologyOrderItemGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RadiologyOrderItemGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RadiologyOrderItemCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RadiologyOrderItemCountAggregateOutputType> | number;
                };
            };
        };
        RadiologyTestCatalog: {
            payload: Prisma.$RadiologyTestCatalogPayload<ExtArgs>;
            fields: Prisma.RadiologyTestCatalogFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RadiologyTestCatalogFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyTestCatalogPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RadiologyTestCatalogFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyTestCatalogPayload>;
                };
                findFirst: {
                    args: Prisma.RadiologyTestCatalogFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyTestCatalogPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RadiologyTestCatalogFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyTestCatalogPayload>;
                };
                findMany: {
                    args: Prisma.RadiologyTestCatalogFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyTestCatalogPayload>[];
                };
                create: {
                    args: Prisma.RadiologyTestCatalogCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyTestCatalogPayload>;
                };
                createMany: {
                    args: Prisma.RadiologyTestCatalogCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.RadiologyTestCatalogDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyTestCatalogPayload>;
                };
                update: {
                    args: Prisma.RadiologyTestCatalogUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyTestCatalogPayload>;
                };
                deleteMany: {
                    args: Prisma.RadiologyTestCatalogDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RadiologyTestCatalogUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.RadiologyTestCatalogUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RadiologyTestCatalogPayload>;
                };
                aggregate: {
                    args: Prisma.RadiologyTestCatalogAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRadiologyTestCatalog>;
                };
                groupBy: {
                    args: Prisma.RadiologyTestCatalogGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RadiologyTestCatalogGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RadiologyTestCatalogCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RadiologyTestCatalogCountAggregateOutputType> | number;
                };
            };
        };
        AuditLog: {
            payload: Prisma.$AuditLogPayload<ExtArgs>;
            fields: Prisma.AuditLogFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AuditLogFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AuditLogFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>;
                };
                findFirst: {
                    args: Prisma.AuditLogFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AuditLogFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>;
                };
                findMany: {
                    args: Prisma.AuditLogFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>[];
                };
                create: {
                    args: Prisma.AuditLogCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>;
                };
                createMany: {
                    args: Prisma.AuditLogCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.AuditLogDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>;
                };
                update: {
                    args: Prisma.AuditLogUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>;
                };
                deleteMany: {
                    args: Prisma.AuditLogDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AuditLogUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.AuditLogUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>;
                };
                aggregate: {
                    args: Prisma.AuditLogAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAuditLog>;
                };
                groupBy: {
                    args: Prisma.AuditLogGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AuditLogGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AuditLogCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AuditLogCountAggregateOutputType> | number;
                };
            };
        };
        Notification: {
            payload: Prisma.$NotificationPayload<ExtArgs>;
            fields: Prisma.NotificationFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.NotificationFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.NotificationFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationPayload>;
                };
                findFirst: {
                    args: Prisma.NotificationFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.NotificationFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationPayload>;
                };
                findMany: {
                    args: Prisma.NotificationFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationPayload>[];
                };
                create: {
                    args: Prisma.NotificationCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationPayload>;
                };
                createMany: {
                    args: Prisma.NotificationCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.NotificationDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationPayload>;
                };
                update: {
                    args: Prisma.NotificationUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationPayload>;
                };
                deleteMany: {
                    args: Prisma.NotificationDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.NotificationUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.NotificationUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationPayload>;
                };
                aggregate: {
                    args: Prisma.NotificationAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateNotification>;
                };
                groupBy: {
                    args: Prisma.NotificationGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.NotificationGroupByOutputType>[];
                };
                count: {
                    args: Prisma.NotificationCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.NotificationCountAggregateOutputType> | number;
                };
            };
        };
        FileAttachment: {
            payload: Prisma.$FileAttachmentPayload<ExtArgs>;
            fields: Prisma.FileAttachmentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.FileAttachmentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FileAttachmentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.FileAttachmentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FileAttachmentPayload>;
                };
                findFirst: {
                    args: Prisma.FileAttachmentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FileAttachmentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.FileAttachmentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FileAttachmentPayload>;
                };
                findMany: {
                    args: Prisma.FileAttachmentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FileAttachmentPayload>[];
                };
                create: {
                    args: Prisma.FileAttachmentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FileAttachmentPayload>;
                };
                createMany: {
                    args: Prisma.FileAttachmentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.FileAttachmentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FileAttachmentPayload>;
                };
                update: {
                    args: Prisma.FileAttachmentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FileAttachmentPayload>;
                };
                deleteMany: {
                    args: Prisma.FileAttachmentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.FileAttachmentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.FileAttachmentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FileAttachmentPayload>;
                };
                aggregate: {
                    args: Prisma.FileAttachmentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateFileAttachment>;
                };
                groupBy: {
                    args: Prisma.FileAttachmentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FileAttachmentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.FileAttachmentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FileAttachmentCountAggregateOutputType> | number;
                };
            };
        };
        TenantSetting: {
            payload: Prisma.$TenantSettingPayload<ExtArgs>;
            fields: Prisma.TenantSettingFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.TenantSettingFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSettingPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.TenantSettingFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSettingPayload>;
                };
                findFirst: {
                    args: Prisma.TenantSettingFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSettingPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.TenantSettingFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSettingPayload>;
                };
                findMany: {
                    args: Prisma.TenantSettingFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSettingPayload>[];
                };
                create: {
                    args: Prisma.TenantSettingCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSettingPayload>;
                };
                createMany: {
                    args: Prisma.TenantSettingCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.TenantSettingDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSettingPayload>;
                };
                update: {
                    args: Prisma.TenantSettingUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSettingPayload>;
                };
                deleteMany: {
                    args: Prisma.TenantSettingDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.TenantSettingUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.TenantSettingUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSettingPayload>;
                };
                aggregate: {
                    args: Prisma.TenantSettingAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTenantSetting>;
                };
                groupBy: {
                    args: Prisma.TenantSettingGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TenantSettingGroupByOutputType>[];
                };
                count: {
                    args: Prisma.TenantSettingCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TenantSettingCountAggregateOutputType> | number;
                };
            };
        };
        SubscriptionPlan: {
            payload: Prisma.$SubscriptionPlanPayload<ExtArgs>;
            fields: Prisma.SubscriptionPlanFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.SubscriptionPlanFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubscriptionPlanPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.SubscriptionPlanFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubscriptionPlanPayload>;
                };
                findFirst: {
                    args: Prisma.SubscriptionPlanFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubscriptionPlanPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.SubscriptionPlanFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubscriptionPlanPayload>;
                };
                findMany: {
                    args: Prisma.SubscriptionPlanFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubscriptionPlanPayload>[];
                };
                create: {
                    args: Prisma.SubscriptionPlanCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubscriptionPlanPayload>;
                };
                createMany: {
                    args: Prisma.SubscriptionPlanCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.SubscriptionPlanDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubscriptionPlanPayload>;
                };
                update: {
                    args: Prisma.SubscriptionPlanUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubscriptionPlanPayload>;
                };
                deleteMany: {
                    args: Prisma.SubscriptionPlanDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.SubscriptionPlanUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.SubscriptionPlanUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubscriptionPlanPayload>;
                };
                aggregate: {
                    args: Prisma.SubscriptionPlanAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSubscriptionPlan>;
                };
                groupBy: {
                    args: Prisma.SubscriptionPlanGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SubscriptionPlanGroupByOutputType>[];
                };
                count: {
                    args: Prisma.SubscriptionPlanCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SubscriptionPlanCountAggregateOutputType> | number;
                };
            };
        };
        PlanPrice: {
            payload: Prisma.$PlanPricePayload<ExtArgs>;
            fields: Prisma.PlanPriceFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PlanPriceFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanPricePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PlanPriceFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanPricePayload>;
                };
                findFirst: {
                    args: Prisma.PlanPriceFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanPricePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PlanPriceFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanPricePayload>;
                };
                findMany: {
                    args: Prisma.PlanPriceFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanPricePayload>[];
                };
                create: {
                    args: Prisma.PlanPriceCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanPricePayload>;
                };
                createMany: {
                    args: Prisma.PlanPriceCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.PlanPriceDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanPricePayload>;
                };
                update: {
                    args: Prisma.PlanPriceUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanPricePayload>;
                };
                deleteMany: {
                    args: Prisma.PlanPriceDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PlanPriceUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.PlanPriceUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanPricePayload>;
                };
                aggregate: {
                    args: Prisma.PlanPriceAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePlanPrice>;
                };
                groupBy: {
                    args: Prisma.PlanPriceGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PlanPriceGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PlanPriceCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PlanPriceCountAggregateOutputType> | number;
                };
            };
        };
        PlanPriceProvider: {
            payload: Prisma.$PlanPriceProviderPayload<ExtArgs>;
            fields: Prisma.PlanPriceProviderFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PlanPriceProviderFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanPriceProviderPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PlanPriceProviderFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanPriceProviderPayload>;
                };
                findFirst: {
                    args: Prisma.PlanPriceProviderFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanPriceProviderPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PlanPriceProviderFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanPriceProviderPayload>;
                };
                findMany: {
                    args: Prisma.PlanPriceProviderFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanPriceProviderPayload>[];
                };
                create: {
                    args: Prisma.PlanPriceProviderCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanPriceProviderPayload>;
                };
                createMany: {
                    args: Prisma.PlanPriceProviderCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.PlanPriceProviderDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanPriceProviderPayload>;
                };
                update: {
                    args: Prisma.PlanPriceProviderUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanPriceProviderPayload>;
                };
                deleteMany: {
                    args: Prisma.PlanPriceProviderDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PlanPriceProviderUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.PlanPriceProviderUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanPriceProviderPayload>;
                };
                aggregate: {
                    args: Prisma.PlanPriceProviderAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePlanPriceProvider>;
                };
                groupBy: {
                    args: Prisma.PlanPriceProviderGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PlanPriceProviderGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PlanPriceProviderCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PlanPriceProviderCountAggregateOutputType> | number;
                };
            };
        };
        PlanLimit: {
            payload: Prisma.$PlanLimitPayload<ExtArgs>;
            fields: Prisma.PlanLimitFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PlanLimitFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanLimitPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PlanLimitFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanLimitPayload>;
                };
                findFirst: {
                    args: Prisma.PlanLimitFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanLimitPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PlanLimitFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanLimitPayload>;
                };
                findMany: {
                    args: Prisma.PlanLimitFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanLimitPayload>[];
                };
                create: {
                    args: Prisma.PlanLimitCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanLimitPayload>;
                };
                createMany: {
                    args: Prisma.PlanLimitCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.PlanLimitDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanLimitPayload>;
                };
                update: {
                    args: Prisma.PlanLimitUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanLimitPayload>;
                };
                deleteMany: {
                    args: Prisma.PlanLimitDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PlanLimitUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.PlanLimitUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanLimitPayload>;
                };
                aggregate: {
                    args: Prisma.PlanLimitAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePlanLimit>;
                };
                groupBy: {
                    args: Prisma.PlanLimitGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PlanLimitGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PlanLimitCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PlanLimitCountAggregateOutputType> | number;
                };
            };
        };
        PlanFeature: {
            payload: Prisma.$PlanFeaturePayload<ExtArgs>;
            fields: Prisma.PlanFeatureFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PlanFeatureFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanFeaturePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PlanFeatureFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanFeaturePayload>;
                };
                findFirst: {
                    args: Prisma.PlanFeatureFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanFeaturePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PlanFeatureFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanFeaturePayload>;
                };
                findMany: {
                    args: Prisma.PlanFeatureFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanFeaturePayload>[];
                };
                create: {
                    args: Prisma.PlanFeatureCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanFeaturePayload>;
                };
                createMany: {
                    args: Prisma.PlanFeatureCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.PlanFeatureDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanFeaturePayload>;
                };
                update: {
                    args: Prisma.PlanFeatureUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanFeaturePayload>;
                };
                deleteMany: {
                    args: Prisma.PlanFeatureDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PlanFeatureUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.PlanFeatureUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlanFeaturePayload>;
                };
                aggregate: {
                    args: Prisma.PlanFeatureAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePlanFeature>;
                };
                groupBy: {
                    args: Prisma.PlanFeatureGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PlanFeatureGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PlanFeatureCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PlanFeatureCountAggregateOutputType> | number;
                };
            };
        };
        TenantSubscription: {
            payload: Prisma.$TenantSubscriptionPayload<ExtArgs>;
            fields: Prisma.TenantSubscriptionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.TenantSubscriptionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSubscriptionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.TenantSubscriptionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSubscriptionPayload>;
                };
                findFirst: {
                    args: Prisma.TenantSubscriptionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSubscriptionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.TenantSubscriptionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSubscriptionPayload>;
                };
                findMany: {
                    args: Prisma.TenantSubscriptionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSubscriptionPayload>[];
                };
                create: {
                    args: Prisma.TenantSubscriptionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSubscriptionPayload>;
                };
                createMany: {
                    args: Prisma.TenantSubscriptionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.TenantSubscriptionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSubscriptionPayload>;
                };
                update: {
                    args: Prisma.TenantSubscriptionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSubscriptionPayload>;
                };
                deleteMany: {
                    args: Prisma.TenantSubscriptionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.TenantSubscriptionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.TenantSubscriptionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSubscriptionPayload>;
                };
                aggregate: {
                    args: Prisma.TenantSubscriptionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTenantSubscription>;
                };
                groupBy: {
                    args: Prisma.TenantSubscriptionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TenantSubscriptionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.TenantSubscriptionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TenantSubscriptionCountAggregateOutputType> | number;
                };
            };
        };
        SubscriptionProvider: {
            payload: Prisma.$SubscriptionProviderPayload<ExtArgs>;
            fields: Prisma.SubscriptionProviderFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.SubscriptionProviderFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubscriptionProviderPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.SubscriptionProviderFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubscriptionProviderPayload>;
                };
                findFirst: {
                    args: Prisma.SubscriptionProviderFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubscriptionProviderPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.SubscriptionProviderFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubscriptionProviderPayload>;
                };
                findMany: {
                    args: Prisma.SubscriptionProviderFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubscriptionProviderPayload>[];
                };
                create: {
                    args: Prisma.SubscriptionProviderCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubscriptionProviderPayload>;
                };
                createMany: {
                    args: Prisma.SubscriptionProviderCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.SubscriptionProviderDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubscriptionProviderPayload>;
                };
                update: {
                    args: Prisma.SubscriptionProviderUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubscriptionProviderPayload>;
                };
                deleteMany: {
                    args: Prisma.SubscriptionProviderDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.SubscriptionProviderUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.SubscriptionProviderUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubscriptionProviderPayload>;
                };
                aggregate: {
                    args: Prisma.SubscriptionProviderAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSubscriptionProvider>;
                };
                groupBy: {
                    args: Prisma.SubscriptionProviderGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SubscriptionProviderGroupByOutputType>[];
                };
                count: {
                    args: Prisma.SubscriptionProviderCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SubscriptionProviderCountAggregateOutputType> | number;
                };
            };
        };
        PaymentWebhookEvent: {
            payload: Prisma.$PaymentWebhookEventPayload<ExtArgs>;
            fields: Prisma.PaymentWebhookEventFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PaymentWebhookEventFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentWebhookEventPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PaymentWebhookEventFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentWebhookEventPayload>;
                };
                findFirst: {
                    args: Prisma.PaymentWebhookEventFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentWebhookEventPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PaymentWebhookEventFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentWebhookEventPayload>;
                };
                findMany: {
                    args: Prisma.PaymentWebhookEventFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentWebhookEventPayload>[];
                };
                create: {
                    args: Prisma.PaymentWebhookEventCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentWebhookEventPayload>;
                };
                createMany: {
                    args: Prisma.PaymentWebhookEventCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.PaymentWebhookEventDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentWebhookEventPayload>;
                };
                update: {
                    args: Prisma.PaymentWebhookEventUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentWebhookEventPayload>;
                };
                deleteMany: {
                    args: Prisma.PaymentWebhookEventDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PaymentWebhookEventUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.PaymentWebhookEventUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentWebhookEventPayload>;
                };
                aggregate: {
                    args: Prisma.PaymentWebhookEventAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePaymentWebhookEvent>;
                };
                groupBy: {
                    args: Prisma.PaymentWebhookEventGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PaymentWebhookEventGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PaymentWebhookEventCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PaymentWebhookEventCountAggregateOutputType> | number;
                };
            };
        };
        TenantSubscriptionEvent: {
            payload: Prisma.$TenantSubscriptionEventPayload<ExtArgs>;
            fields: Prisma.TenantSubscriptionEventFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.TenantSubscriptionEventFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSubscriptionEventPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.TenantSubscriptionEventFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSubscriptionEventPayload>;
                };
                findFirst: {
                    args: Prisma.TenantSubscriptionEventFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSubscriptionEventPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.TenantSubscriptionEventFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSubscriptionEventPayload>;
                };
                findMany: {
                    args: Prisma.TenantSubscriptionEventFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSubscriptionEventPayload>[];
                };
                create: {
                    args: Prisma.TenantSubscriptionEventCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSubscriptionEventPayload>;
                };
                createMany: {
                    args: Prisma.TenantSubscriptionEventCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.TenantSubscriptionEventDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSubscriptionEventPayload>;
                };
                update: {
                    args: Prisma.TenantSubscriptionEventUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSubscriptionEventPayload>;
                };
                deleteMany: {
                    args: Prisma.TenantSubscriptionEventDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.TenantSubscriptionEventUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.TenantSubscriptionEventUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantSubscriptionEventPayload>;
                };
                aggregate: {
                    args: Prisma.TenantSubscriptionEventAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTenantSubscriptionEvent>;
                };
                groupBy: {
                    args: Prisma.TenantSubscriptionEventGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TenantSubscriptionEventGroupByOutputType>[];
                };
                count: {
                    args: Prisma.TenantSubscriptionEventCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TenantSubscriptionEventCountAggregateOutputType> | number;
                };
            };
        };
        Tenant: {
            payload: Prisma.$TenantPayload<ExtArgs>;
            fields: Prisma.TenantFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.TenantFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.TenantFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantPayload>;
                };
                findFirst: {
                    args: Prisma.TenantFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.TenantFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantPayload>;
                };
                findMany: {
                    args: Prisma.TenantFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantPayload>[];
                };
                create: {
                    args: Prisma.TenantCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantPayload>;
                };
                createMany: {
                    args: Prisma.TenantCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.TenantDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantPayload>;
                };
                update: {
                    args: Prisma.TenantUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantPayload>;
                };
                deleteMany: {
                    args: Prisma.TenantDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.TenantUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.TenantUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TenantPayload>;
                };
                aggregate: {
                    args: Prisma.TenantAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTenant>;
                };
                groupBy: {
                    args: Prisma.TenantGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TenantGroupByOutputType>[];
                };
                count: {
                    args: Prisma.TenantCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TenantCountAggregateOutputType> | number;
                };
            };
        };
        MrnSequence: {
            payload: Prisma.$MrnSequencePayload<ExtArgs>;
            fields: Prisma.MrnSequenceFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MrnSequenceFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MrnSequencePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MrnSequenceFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MrnSequencePayload>;
                };
                findFirst: {
                    args: Prisma.MrnSequenceFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MrnSequencePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MrnSequenceFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MrnSequencePayload>;
                };
                findMany: {
                    args: Prisma.MrnSequenceFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MrnSequencePayload>[];
                };
                create: {
                    args: Prisma.MrnSequenceCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MrnSequencePayload>;
                };
                createMany: {
                    args: Prisma.MrnSequenceCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.MrnSequenceDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MrnSequencePayload>;
                };
                update: {
                    args: Prisma.MrnSequenceUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MrnSequencePayload>;
                };
                deleteMany: {
                    args: Prisma.MrnSequenceDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MrnSequenceUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.MrnSequenceUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MrnSequencePayload>;
                };
                aggregate: {
                    args: Prisma.MrnSequenceAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMrnSequence>;
                };
                groupBy: {
                    args: Prisma.MrnSequenceGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MrnSequenceGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MrnSequenceCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MrnSequenceCountAggregateOutputType> | number;
                };
            };
        };
    };
} & {
    other: {
        payload: any;
        operations: {
            $executeRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $executeRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
            $queryRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $queryRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
        };
    };
};
/**
 * Enums
 */
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: 'ReadUncommitted';
    readonly ReadCommitted: 'ReadCommitted';
    readonly RepeatableRead: 'RepeatableRead';
    readonly Serializable: 'Serializable';
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const MembershipScalarFieldEnum: {
    readonly id: 'id';
    readonly userId: 'userId';
    readonly tenantId: 'tenantId';
    readonly type: 'type';
    readonly status: 'status';
    readonly primaryLocationId: 'primaryLocationId';
    readonly primaryDepartmentId: 'primaryDepartmentId';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type MembershipScalarFieldEnum = (typeof MembershipScalarFieldEnum)[keyof typeof MembershipScalarFieldEnum];
export declare const MembershipRoleScalarFieldEnum: {
    readonly id: 'id';
    readonly membershipId: 'membershipId';
    readonly roleId: 'roleId';
    readonly locationId: 'locationId';
    readonly createdAt: 'createdAt';
};
export type MembershipRoleScalarFieldEnum = (typeof MembershipRoleScalarFieldEnum)[keyof typeof MembershipRoleScalarFieldEnum];
export declare const MembershipInviteScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly email: 'email';
    readonly membershipId: 'membershipId';
    readonly firstName: 'firstName';
    readonly lastName: 'lastName';
    readonly type: 'type';
    readonly primaryLocationId: 'primaryLocationId';
    readonly primaryDepartmentId: 'primaryDepartmentId';
    readonly status: 'status';
    readonly tokenHash: 'tokenHash';
    readonly invitedById: 'invitedById';
    readonly acceptedAt: 'acceptedAt';
    readonly acceptedById: 'acceptedById';
    readonly expiresAt: 'expiresAt';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type MembershipInviteScalarFieldEnum = (typeof MembershipInviteScalarFieldEnum)[keyof typeof MembershipInviteScalarFieldEnum];
export declare const MembershipInviteRoleScalarFieldEnum: {
    readonly id: 'id';
    readonly membershipInviteId: 'membershipInviteId';
    readonly roleId: 'roleId';
    readonly locationId: 'locationId';
    readonly createdAt: 'createdAt';
};
export type MembershipInviteRoleScalarFieldEnum = (typeof MembershipInviteRoleScalarFieldEnum)[keyof typeof MembershipInviteRoleScalarFieldEnum];
export declare const OtpScalarFieldEnum: {
    readonly id: 'id';
    readonly userId: 'userId';
    readonly purpose: 'purpose';
    readonly codeHash: 'codeHash';
    readonly attempts: 'attempts';
    readonly maxAttempts: 'maxAttempts';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly expiresAt: 'expiresAt';
    readonly consumedAt: 'consumedAt';
};
export type OtpScalarFieldEnum = (typeof OtpScalarFieldEnum)[keyof typeof OtpScalarFieldEnum];
export declare const RolePermissionScalarFieldEnum: {
    readonly id: 'id';
    readonly roleId: 'roleId';
    readonly permissionId: 'permissionId';
    readonly createdAt: 'createdAt';
};
export type RolePermissionScalarFieldEnum = (typeof RolePermissionScalarFieldEnum)[keyof typeof RolePermissionScalarFieldEnum];
export declare const PermissionScalarFieldEnum: {
    readonly id: 'id';
    readonly code: 'code';
    readonly name: 'name';
    readonly description: 'description';
    readonly module: 'module';
    readonly resource: 'resource';
    readonly action: 'action';
    readonly group: 'group';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
};
export type PermissionScalarFieldEnum = (typeof PermissionScalarFieldEnum)[keyof typeof PermissionScalarFieldEnum];
export declare const RoleScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly code: 'code';
    readonly name: 'name';
    readonly description: 'description';
    readonly isSystem: 'isSystem';
    readonly isEditable: 'isEditable';
    readonly isDeletable: 'isDeletable';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type RoleScalarFieldEnum = (typeof RoleScalarFieldEnum)[keyof typeof RoleScalarFieldEnum];
export declare const UserScalarFieldEnum: {
    readonly id: 'id';
    readonly firstName: 'firstName';
    readonly lastName: 'lastName';
    readonly otherNames: 'otherNames';
    readonly email: 'email';
    readonly phone: 'phone';
    readonly passwordHash: 'passwordHash';
    readonly hasPassword: 'hasPassword';
    readonly status: 'status';
    readonly lastLoginAt: 'lastLoginAt';
    readonly primaryLocationId: 'primaryLocationId';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum];
export declare const SessionScalarFieldEnum: {
    readonly id: 'id';
    readonly jti: 'jti';
    readonly userId: 'userId';
    readonly membershipId: 'membershipId';
    readonly locationId: 'locationId';
    readonly currentTokenHash: 'currentTokenHash';
    readonly userAgent: 'userAgent';
    readonly ipAddress: 'ipAddress';
    readonly revokedAt: 'revokedAt';
    readonly revokedReason: 'revokedReason';
    readonly createdAt: 'createdAt';
    readonly lastUsedAt: 'lastUsedAt';
    readonly expiresAt: 'expiresAt';
};
export type SessionScalarFieldEnum = (typeof SessionScalarFieldEnum)[keyof typeof SessionScalarFieldEnum];
export declare const AdmissionScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly patientId: 'patientId';
    readonly encounterId: 'encounterId';
    readonly bedId: 'bedId';
    readonly admittedById: 'admittedById';
    readonly dischargedById: 'dischargedById';
    readonly status: 'status';
    readonly admissionReason: 'admissionReason';
    readonly admittedAt: 'admittedAt';
    readonly expectedDischargeAt: 'expectedDischargeAt';
    readonly dischargedAt: 'dischargedAt';
    readonly dischargeSummary: 'dischargeSummary';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type AdmissionScalarFieldEnum = (typeof AdmissionScalarFieldEnum)[keyof typeof AdmissionScalarFieldEnum];
export declare const AppointmentScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly patientId: 'patientId';
    readonly locationId: 'locationId';
    readonly departmentId: 'departmentId';
    readonly clinicianId: 'clinicianId';
    readonly status: 'status';
    readonly reason: 'reason';
    readonly scheduledAt: 'scheduledAt';
    readonly durationMinutes: 'durationMinutes';
    readonly checkInAt: 'checkInAt';
    readonly checkOutAt: 'checkOutAt';
    readonly queueNumber: 'queueNumber';
    readonly notes: 'notes';
    readonly metadata: 'metadata';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type AppointmentScalarFieldEnum = (typeof AppointmentScalarFieldEnum)[keyof typeof AppointmentScalarFieldEnum];
export declare const DiagnosesScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly encounterId: 'encounterId';
    readonly patientId: 'patientId';
    readonly code: 'code';
    readonly name: 'name';
    readonly notes: 'notes';
    readonly isPrimary: 'isPrimary';
    readonly type: 'type';
    readonly diagnosedAt: 'diagnosedAt';
    readonly createdAt: 'createdAt';
    readonly deletedAt: 'deletedAt';
};
export type DiagnosesScalarFieldEnum = (typeof DiagnosesScalarFieldEnum)[keyof typeof DiagnosesScalarFieldEnum];
export declare const EncounterScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly patientId: 'patientId';
    readonly appointmentId: 'appointmentId';
    readonly locationId: 'locationId';
    readonly departmentId: 'departmentId';
    readonly clinicianId: 'clinicianId';
    readonly type: 'type';
    readonly status: 'status';
    readonly chiefComplaint: 'chiefComplaint';
    readonly history: 'history';
    readonly examinationNotes: 'examinationNotes';
    readonly assessment: 'assessment';
    readonly plan: 'plan';
    readonly followUpDate: 'followUpDate';
    readonly startedAt: 'startedAt';
    readonly endedAt: 'endedAt';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type EncounterScalarFieldEnum = (typeof EncounterScalarFieldEnum)[keyof typeof EncounterScalarFieldEnum];
export declare const PrescriptionScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly encounterId: 'encounterId';
    readonly prescribedById: 'prescribedById';
    readonly notes: 'notes';
    readonly status: 'status';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type PrescriptionScalarFieldEnum = (typeof PrescriptionScalarFieldEnum)[keyof typeof PrescriptionScalarFieldEnum];
export declare const PrescriptionItemScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly prescriptionId: 'prescriptionId';
    readonly medicationId: 'medicationId';
    readonly medicationName: 'medicationName';
    readonly dosage: 'dosage';
    readonly frequency: 'frequency';
    readonly durationDays: 'durationDays';
    readonly instructions: 'instructions';
    readonly quantity: 'quantity';
    readonly createdAt: 'createdAt';
    readonly deletedAt: 'deletedAt';
};
export type PrescriptionItemScalarFieldEnum = (typeof PrescriptionItemScalarFieldEnum)[keyof typeof PrescriptionItemScalarFieldEnum];
export declare const QueueSequenceScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly locationId: 'locationId';
    readonly queueDate: 'queueDate';
    readonly lastValue: 'lastValue';
    readonly updatedAt: 'updatedAt';
};
export type QueueSequenceScalarFieldEnum = (typeof QueueSequenceScalarFieldEnum)[keyof typeof QueueSequenceScalarFieldEnum];
export declare const VitalSignScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly encounterId: 'encounterId';
    readonly patientId: 'patientId';
    readonly temperature: 'temperature';
    readonly pulse: 'pulse';
    readonly respiration: 'respiration';
    readonly systolic: 'systolic';
    readonly diastolic: 'diastolic';
    readonly spo2: 'spo2';
    readonly weightKg: 'weightKg';
    readonly heightCm: 'heightCm';
    readonly bmi: 'bmi';
    readonly recordedAt: 'recordedAt';
    readonly createdAt: 'createdAt';
    readonly deletedAt: 'deletedAt';
};
export type VitalSignScalarFieldEnum = (typeof VitalSignScalarFieldEnum)[keyof typeof VitalSignScalarFieldEnum];
export declare const InvoiceScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly patientId: 'patientId';
    readonly locationId: 'locationId';
    readonly subscriptionId: 'subscriptionId';
    readonly invoiceNo: 'invoiceNo';
    readonly status: 'status';
    readonly currency: 'currency';
    readonly subTotal: 'subTotal';
    readonly taxTotal: 'taxTotal';
    readonly discountTotal: 'discountTotal';
    readonly grandTotal: 'grandTotal';
    readonly balanceDue: 'balanceDue';
    readonly issuedAt: 'issuedAt';
    readonly dueAt: 'dueAt';
    readonly notes: 'notes';
    readonly createdById: 'createdById';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type InvoiceScalarFieldEnum = (typeof InvoiceScalarFieldEnum)[keyof typeof InvoiceScalarFieldEnum];
export declare const InvoiceItemScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly invoiceId: 'invoiceId';
    readonly description: 'description';
    readonly quantity: 'quantity';
    readonly unitPrice: 'unitPrice';
    readonly lineTotal: 'lineTotal';
    readonly itemType: 'itemType';
    readonly createdAt: 'createdAt';
    readonly deletedAt: 'deletedAt';
};
export type InvoiceItemScalarFieldEnum = (typeof InvoiceItemScalarFieldEnum)[keyof typeof InvoiceItemScalarFieldEnum];
export declare const PaymentScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly invoiceId: 'invoiceId';
    readonly locationId: 'locationId';
    readonly patientId: 'patientId';
    readonly subscriptionId: 'subscriptionId';
    readonly internalRef: 'internalRef';
    readonly providerTransactionRef: 'providerTransactionRef';
    readonly provider: 'provider';
    readonly amount: 'amount';
    readonly currency: 'currency';
    readonly status: 'status';
    readonly method: 'method';
    readonly renewalKey: 'renewalKey';
    readonly paidAt: 'paidAt';
    readonly metadata: 'metadata';
    readonly refundedAmount: 'refundedAmount';
    readonly refundReason: 'refundReason';
    readonly refundedAt: 'refundedAt';
    readonly webhookEventId: 'webhookEventId';
    readonly createdById: 'createdById';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type PaymentScalarFieldEnum = (typeof PaymentScalarFieldEnum)[keyof typeof PaymentScalarFieldEnum];
export declare const InventoryItemScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly locationId: 'locationId';
    readonly code: 'code';
    readonly name: 'name';
    readonly type: 'type';
    readonly description: 'description';
    readonly unitOfMeasure: 'unitOfMeasure';
    readonly reorderLevel: 'reorderLevel';
    readonly currentStock: 'currentStock';
    readonly unitCost: 'unitCost';
    readonly isActive: 'isActive';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type InventoryItemScalarFieldEnum = (typeof InventoryItemScalarFieldEnum)[keyof typeof InventoryItemScalarFieldEnum];
export declare const StockMovementScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly inventoryItemId: 'inventoryItemId';
    readonly locationId: 'locationId';
    readonly type: 'type';
    readonly quantity: 'quantity';
    readonly referenceNo: 'referenceNo';
    readonly notes: 'notes';
    readonly occurredAt: 'occurredAt';
    readonly createdById: 'createdById';
    readonly createdAt: 'createdAt';
    readonly deletedAt: 'deletedAt';
};
export type StockMovementScalarFieldEnum = (typeof StockMovementScalarFieldEnum)[keyof typeof StockMovementScalarFieldEnum];
export declare const LabOrderScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly encounterId: 'encounterId';
    readonly orderedById: 'orderedById';
    readonly locationId: 'locationId';
    readonly status: 'status';
    readonly notes: 'notes';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type LabOrderScalarFieldEnum = (typeof LabOrderScalarFieldEnum)[keyof typeof LabOrderScalarFieldEnum];
export declare const LabOrderItemScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly labOrderId: 'labOrderId';
    readonly labTestCatalogId: 'labTestCatalogId';
    readonly result: 'result';
    readonly resultValue: 'resultValue';
    readonly unit: 'unit';
    readonly referenceRange: 'referenceRange';
    readonly status: 'status';
    readonly reportedAt: 'reportedAt';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type LabOrderItemScalarFieldEnum = (typeof LabOrderItemScalarFieldEnum)[keyof typeof LabOrderItemScalarFieldEnum];
export declare const LabTestCatalogScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly code: 'code';
    readonly name: 'name';
    readonly description: 'description';
    readonly category: 'category';
    readonly price: 'price';
    readonly isActive: 'isActive';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type LabTestCatalogScalarFieldEnum = (typeof LabTestCatalogScalarFieldEnum)[keyof typeof LabTestCatalogScalarFieldEnum];
export declare const DepartmentScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly locationId: 'locationId';
    readonly code: 'code';
    readonly name: 'name';
    readonly description: 'description';
    readonly isActive: 'isActive';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type DepartmentScalarFieldEnum = (typeof DepartmentScalarFieldEnum)[keyof typeof DepartmentScalarFieldEnum];
export declare const LocationScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly status: 'status';
    readonly parentLocationId: 'parentLocationId';
    readonly code: 'code';
    readonly name: 'name';
    readonly type: 'type';
    readonly isOperational: 'isOperational';
    readonly country: 'country';
    readonly stateProvince: 'stateProvince';
    readonly city: 'city';
    readonly addressLine1: 'addressLine1';
    readonly addressLine2: 'addressLine2';
    readonly postalCode: 'postalCode';
    readonly timezone: 'timezone';
    readonly latitude: 'latitude';
    readonly longitude: 'longitude';
    readonly memberCreatedById: 'memberCreatedById';
    readonly phone: 'phone';
    readonly email: 'email';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type LocationScalarFieldEnum = (typeof LocationScalarFieldEnum)[keyof typeof LocationScalarFieldEnum];
export declare const RoomScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly wardId: 'wardId';
    readonly code: 'code';
    readonly name: 'name';
    readonly roomType: 'roomType';
    readonly isActive: 'isActive';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type RoomScalarFieldEnum = (typeof RoomScalarFieldEnum)[keyof typeof RoomScalarFieldEnum];
export declare const BedScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly roomId: 'roomId';
    readonly code: 'code';
    readonly status: 'status';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type BedScalarFieldEnum = (typeof BedScalarFieldEnum)[keyof typeof BedScalarFieldEnum];
export declare const StaffProfileScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly membershipId: 'membershipId';
    readonly employeeNo: 'employeeNo';
    readonly locationId: 'locationId';
    readonly departmentId: 'departmentId';
    readonly jobTitle: 'jobTitle';
    readonly specialty: 'specialty';
    readonly licenseNumber: 'licenseNumber';
    readonly employmentType: 'employmentType';
    readonly hireDate: 'hireDate';
    readonly terminationDate: 'terminationDate';
    readonly isActive: 'isActive';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type StaffProfileScalarFieldEnum = (typeof StaffProfileScalarFieldEnum)[keyof typeof StaffProfileScalarFieldEnum];
export declare const StaffAssignmentScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly staffProfileId: 'staffProfileId';
    readonly locationId: 'locationId';
    readonly departmentId: 'departmentId';
    readonly isPrimary: 'isPrimary';
    readonly isActive: 'isActive';
    readonly startDate: 'startDate';
    readonly endDate: 'endDate';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type StaffAssignmentScalarFieldEnum = (typeof StaffAssignmentScalarFieldEnum)[keyof typeof StaffAssignmentScalarFieldEnum];
export declare const WardScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly locationId: 'locationId';
    readonly code: 'code';
    readonly name: 'name';
    readonly wardType: 'wardType';
    readonly capacity: 'capacity';
    readonly isActive: 'isActive';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type WardScalarFieldEnum = (typeof WardScalarFieldEnum)[keyof typeof WardScalarFieldEnum];
export declare const AllergyScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly patientId: 'patientId';
    readonly substance: 'substance';
    readonly reaction: 'reaction';
    readonly severity: 'severity';
    readonly notedAt: 'notedAt';
    readonly isActive: 'isActive';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type AllergyScalarFieldEnum = (typeof AllergyScalarFieldEnum)[keyof typeof AllergyScalarFieldEnum];
export declare const EmergencyContactScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly patientId: 'patientId';
    readonly fullName: 'fullName';
    readonly relationship: 'relationship';
    readonly phone: 'phone';
    readonly email: 'email';
    readonly address: 'address';
    readonly isPrimary: 'isPrimary';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type EmergencyContactScalarFieldEnum = (typeof EmergencyContactScalarFieldEnum)[keyof typeof EmergencyContactScalarFieldEnum];
export declare const InsurancePolicyScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly patientId: 'patientId';
    readonly providerName: 'providerName';
    readonly planName: 'planName';
    readonly policyNumber: 'policyNumber';
    readonly memberNumber: 'memberNumber';
    readonly groupNumber: 'groupNumber';
    readonly isPrimary: 'isPrimary';
    readonly startDate: 'startDate';
    readonly endDate: 'endDate';
    readonly metadata: 'metadata';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type InsurancePolicyScalarFieldEnum = (typeof InsurancePolicyScalarFieldEnum)[keyof typeof InsurancePolicyScalarFieldEnum];
export declare const PatientScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly medicalRecordNo: 'medicalRecordNo';
    readonly firstName: 'firstName';
    readonly lastName: 'lastName';
    readonly otherNames: 'otherNames';
    readonly dateOfBirth: 'dateOfBirth';
    readonly sex: 'sex';
    readonly gender: 'gender';
    readonly maritalStatus: 'maritalStatus';
    readonly bloodGroup: 'bloodGroup';
    readonly genotype: 'genotype';
    readonly status: 'status';
    readonly email: 'email';
    readonly phone: 'phone';
    readonly address: 'address';
    readonly country: 'country';
    readonly stateProvince: 'stateProvince';
    readonly city: 'city';
    readonly postalCode: 'postalCode';
    readonly nationality: 'nationality';
    readonly language: 'language';
    readonly religion: 'religion';
    readonly registeredByMembershipId: 'registeredByMembershipId';
    readonly primaryLocationId: 'primaryLocationId';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type PatientScalarFieldEnum = (typeof PatientScalarFieldEnum)[keyof typeof PatientScalarFieldEnum];
export declare const DispenseRecordScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly prescriptionId: 'prescriptionId';
    readonly locationId: 'locationId';
    readonly dispensedById: 'dispensedById';
    readonly status: 'status';
    readonly notes: 'notes';
    readonly dispensedAt: 'dispensedAt';
    readonly createdAt: 'createdAt';
    readonly deletedAt: 'deletedAt';
};
export type DispenseRecordScalarFieldEnum = (typeof DispenseRecordScalarFieldEnum)[keyof typeof DispenseRecordScalarFieldEnum];
export declare const DispenseItemScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly dispenseRecordId: 'dispenseRecordId';
    readonly prescriptionItemId: 'prescriptionItemId';
    readonly medicationId: 'medicationId';
    readonly inventoryItemId: 'inventoryItemId';
    readonly stockMovementId: 'stockMovementId';
    readonly quantityDispensed: 'quantityDispensed';
    readonly batchNo: 'batchNo';
    readonly expiryDate: 'expiryDate';
    readonly unitCost: 'unitCost';
    readonly createdAt: 'createdAt';
};
export type DispenseItemScalarFieldEnum = (typeof DispenseItemScalarFieldEnum)[keyof typeof DispenseItemScalarFieldEnum];
export declare const MedicationScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly code: 'code';
    readonly name: 'name';
    readonly genericName: 'genericName';
    readonly form: 'form';
    readonly strength: 'strength';
    readonly unit: 'unit';
    readonly controlledSubstance: 'controlledSubstance';
    readonly interactionTags: 'interactionTags';
    readonly isActive: 'isActive';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type MedicationScalarFieldEnum = (typeof MedicationScalarFieldEnum)[keyof typeof MedicationScalarFieldEnum];
export declare const RadiologyOrderScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly encounterId: 'encounterId';
    readonly orderedById: 'orderedById';
    readonly locationId: 'locationId';
    readonly status: 'status';
    readonly notes: 'notes';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type RadiologyOrderScalarFieldEnum = (typeof RadiologyOrderScalarFieldEnum)[keyof typeof RadiologyOrderScalarFieldEnum];
export declare const RadiologyOrderItemScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly radiologyOrderId: 'radiologyOrderId';
    readonly radiologyTestCatalogId: 'radiologyTestCatalogId';
    readonly resultSummary: 'resultSummary';
    readonly reportUrl: 'reportUrl';
    readonly status: 'status';
    readonly reportedAt: 'reportedAt';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type RadiologyOrderItemScalarFieldEnum = (typeof RadiologyOrderItemScalarFieldEnum)[keyof typeof RadiologyOrderItemScalarFieldEnum];
export declare const RadiologyTestCatalogScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly code: 'code';
    readonly name: 'name';
    readonly description: 'description';
    readonly modality: 'modality';
    readonly price: 'price';
    readonly isActive: 'isActive';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type RadiologyTestCatalogScalarFieldEnum = (typeof RadiologyTestCatalogScalarFieldEnum)[keyof typeof RadiologyTestCatalogScalarFieldEnum];
export declare const AuditLogScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly actorUserId: 'actorUserId';
    readonly action: 'action';
    readonly entityType: 'entityType';
    readonly entityId: 'entityId';
    readonly summary: 'summary';
    readonly before: 'before';
    readonly after: 'after';
    readonly ipAddress: 'ipAddress';
    readonly userAgent: 'userAgent';
    readonly createdAt: 'createdAt';
};
export type AuditLogScalarFieldEnum = (typeof AuditLogScalarFieldEnum)[keyof typeof AuditLogScalarFieldEnum];
export declare const NotificationScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly userId: 'userId';
    readonly channel: 'channel';
    readonly title: 'title';
    readonly body: 'body';
    readonly isRead: 'isRead';
    readonly sentAt: 'sentAt';
    readonly metadata: 'metadata';
    readonly createdAt: 'createdAt';
};
export type NotificationScalarFieldEnum = (typeof NotificationScalarFieldEnum)[keyof typeof NotificationScalarFieldEnum];
export declare const FileAttachmentScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly fileName: 'fileName';
    readonly originalName: 'originalName';
    readonly mimeType: 'mimeType';
    readonly sizeBytes: 'sizeBytes';
    readonly url: 'url';
    readonly storageKey: 'storageKey';
    readonly entityType: 'entityType';
    readonly entityId: 'entityId';
    readonly uploadedById: 'uploadedById';
    readonly createdAt: 'createdAt';
    readonly deletedAt: 'deletedAt';
};
export type FileAttachmentScalarFieldEnum = (typeof FileAttachmentScalarFieldEnum)[keyof typeof FileAttachmentScalarFieldEnum];
export declare const TenantSettingScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly key: 'key';
    readonly value: 'value';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
};
export type TenantSettingScalarFieldEnum = (typeof TenantSettingScalarFieldEnum)[keyof typeof TenantSettingScalarFieldEnum];
export declare const SubscriptionPlanScalarFieldEnum: {
    readonly id: 'id';
    readonly tier: 'tier';
    readonly name: 'name';
    readonly description: 'description';
    readonly isActive: 'isActive';
    readonly sortOrder: 'sortOrder';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
};
export type SubscriptionPlanScalarFieldEnum = (typeof SubscriptionPlanScalarFieldEnum)[keyof typeof SubscriptionPlanScalarFieldEnum];
export declare const PlanPriceScalarFieldEnum: {
    readonly id: 'id';
    readonly planId: 'planId';
    readonly amount: 'amount';
    readonly currency: 'currency';
    readonly interval: 'interval';
    readonly isActive: 'isActive';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
};
export type PlanPriceScalarFieldEnum = (typeof PlanPriceScalarFieldEnum)[keyof typeof PlanPriceScalarFieldEnum];
export declare const PlanPriceProviderScalarFieldEnum: {
    readonly id: 'id';
    readonly planPriceId: 'planPriceId';
    readonly provider: 'provider';
    readonly providerPriceId: 'providerPriceId';
    readonly status: 'status';
    readonly metadata: 'metadata';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
};
export type PlanPriceProviderScalarFieldEnum = (typeof PlanPriceProviderScalarFieldEnum)[keyof typeof PlanPriceProviderScalarFieldEnum];
export declare const PlanLimitScalarFieldEnum: {
    readonly id: 'id';
    readonly planId: 'planId';
    readonly key: 'key';
    readonly value: 'value';
};
export type PlanLimitScalarFieldEnum = (typeof PlanLimitScalarFieldEnum)[keyof typeof PlanLimitScalarFieldEnum];
export declare const PlanFeatureScalarFieldEnum: {
    readonly id: 'id';
    readonly planId: 'planId';
    readonly key: 'key';
    readonly enabled: 'enabled';
};
export type PlanFeatureScalarFieldEnum = (typeof PlanFeatureScalarFieldEnum)[keyof typeof PlanFeatureScalarFieldEnum];
export declare const TenantSubscriptionScalarFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly planId: 'planId';
    readonly planPriceId: 'planPriceId';
    readonly status: 'status';
    readonly startedAt: 'startedAt';
    readonly trialEndsAt: 'trialEndsAt';
    readonly currentPeriodStart: 'currentPeriodStart';
    readonly currentPeriodEnd: 'currentPeriodEnd';
    readonly cancelAtPeriodEnd: 'cancelAtPeriodEnd';
    readonly cancelAt: 'cancelAt';
    readonly gracePeriodEndsAt: 'gracePeriodEndsAt';
    readonly renewalAttempts: 'renewalAttempts';
    readonly nextRenewalAttemptAt: 'nextRenewalAttemptAt';
    readonly canceledAt: 'canceledAt';
    readonly deactivatedAt: 'deactivatedAt';
    readonly endedAt: 'endedAt';
    readonly pendingPlanId: 'pendingPlanId';
    readonly pendingPlanPriceId: 'pendingPlanPriceId';
    readonly pendingChangeType: 'pendingChangeType';
    readonly pendingEffectiveAt: 'pendingEffectiveAt';
    readonly failedPaymentCount: 'failedPaymentCount';
    readonly paymentProvider: 'paymentProvider';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
};
export type TenantSubscriptionScalarFieldEnum = (typeof TenantSubscriptionScalarFieldEnum)[keyof typeof TenantSubscriptionScalarFieldEnum];
export declare const SubscriptionProviderScalarFieldEnum: {
    readonly id: 'id';
    readonly subscriptionId: 'subscriptionId';
    readonly authorizationCode: 'authorizationCode';
    readonly provider: 'provider';
    readonly providerSubscriptionId: 'providerSubscriptionId';
    readonly status: 'status';
    readonly providerCustomerId: 'providerCustomerId';
    readonly providerPriceId: 'providerPriceId';
    readonly paymentMethodId: 'paymentMethodId';
    readonly cardBrand: 'cardBrand';
    readonly cardLast4: 'cardLast4';
    readonly metadata: 'metadata';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
};
export type SubscriptionProviderScalarFieldEnum = (typeof SubscriptionProviderScalarFieldEnum)[keyof typeof SubscriptionProviderScalarFieldEnum];
export declare const PaymentWebhookEventScalarFieldEnum: {
    readonly id: 'id';
    readonly provider: 'provider';
    readonly providerEventId: 'providerEventId';
    readonly eventType: 'eventType';
    readonly status: 'status';
    readonly errorMessage: 'errorMessage';
    readonly providerCreatedAt: 'providerCreatedAt';
    readonly processedAt: 'processedAt';
    readonly payload: 'payload';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
};
export type PaymentWebhookEventScalarFieldEnum = (typeof PaymentWebhookEventScalarFieldEnum)[keyof typeof PaymentWebhookEventScalarFieldEnum];
export declare const TenantSubscriptionEventScalarFieldEnum: {
    readonly id: 'id';
    readonly subscriptionId: 'subscriptionId';
    readonly tenantId: 'tenantId';
    readonly eventType: 'eventType';
    readonly fromPlanId: 'fromPlanId';
    readonly toPlanId: 'toPlanId';
    readonly fromPlanPriceId: 'fromPlanPriceId';
    readonly toPlanPriceId: 'toPlanPriceId';
    readonly fromStatus: 'fromStatus';
    readonly toStatus: 'toStatus';
    readonly effectiveAt: 'effectiveAt';
    readonly triggeredBy: 'triggeredBy';
    readonly reason: 'reason';
    readonly metadata: 'metadata';
    readonly createdAt: 'createdAt';
};
export type TenantSubscriptionEventScalarFieldEnum = (typeof TenantSubscriptionEventScalarFieldEnum)[keyof typeof TenantSubscriptionEventScalarFieldEnum];
export declare const TenantScalarFieldEnum: {
    readonly id: 'id';
    readonly name: 'name';
    readonly slug: 'slug';
    readonly legalName: 'legalName';
    readonly logoUrl: 'logoUrl';
    readonly email: 'email';
    readonly phone: 'phone';
    readonly website: 'website';
    readonly status: 'status';
    readonly defaultCurrency: 'defaultCurrency';
    readonly defaultTimezone: 'defaultTimezone';
    readonly defaultLocale: 'defaultLocale';
    readonly currentSubscriptionId: 'currentSubscriptionId';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly deletedAt: 'deletedAt';
};
export type TenantScalarFieldEnum = (typeof TenantScalarFieldEnum)[keyof typeof TenantScalarFieldEnum];
export declare const MrnSequenceScalarFieldEnum: {
    readonly tenantId: 'tenantId';
    readonly lastValue: 'lastValue';
    readonly updatedAt: 'updatedAt';
};
export type MrnSequenceScalarFieldEnum = (typeof MrnSequenceScalarFieldEnum)[keyof typeof MrnSequenceScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: 'asc';
    readonly desc: 'desc';
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const NullableJsonNullValueInput: {
    readonly DbNull: runtime.DbNullClass;
    readonly JsonNull: runtime.JsonNullClass;
};
export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput];
export declare const JsonNullValueInput: {
    readonly JsonNull: runtime.JsonNullClass;
};
export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput];
export declare const NullsOrder: {
    readonly first: 'first';
    readonly last: 'last';
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export declare const MembershipOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly userId: 'userId';
    readonly tenantId: 'tenantId';
    readonly primaryLocationId: 'primaryLocationId';
    readonly primaryDepartmentId: 'primaryDepartmentId';
};
export type MembershipOrderByRelevanceFieldEnum = (typeof MembershipOrderByRelevanceFieldEnum)[keyof typeof MembershipOrderByRelevanceFieldEnum];
export declare const MembershipRoleOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly membershipId: 'membershipId';
    readonly roleId: 'roleId';
    readonly locationId: 'locationId';
};
export type MembershipRoleOrderByRelevanceFieldEnum = (typeof MembershipRoleOrderByRelevanceFieldEnum)[keyof typeof MembershipRoleOrderByRelevanceFieldEnum];
export declare const MembershipInviteOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly email: 'email';
    readonly membershipId: 'membershipId';
    readonly firstName: 'firstName';
    readonly lastName: 'lastName';
    readonly primaryLocationId: 'primaryLocationId';
    readonly primaryDepartmentId: 'primaryDepartmentId';
    readonly tokenHash: 'tokenHash';
    readonly invitedById: 'invitedById';
    readonly acceptedById: 'acceptedById';
};
export type MembershipInviteOrderByRelevanceFieldEnum = (typeof MembershipInviteOrderByRelevanceFieldEnum)[keyof typeof MembershipInviteOrderByRelevanceFieldEnum];
export declare const MembershipInviteRoleOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly membershipInviteId: 'membershipInviteId';
    readonly roleId: 'roleId';
    readonly locationId: 'locationId';
};
export type MembershipInviteRoleOrderByRelevanceFieldEnum = (typeof MembershipInviteRoleOrderByRelevanceFieldEnum)[keyof typeof MembershipInviteRoleOrderByRelevanceFieldEnum];
export declare const OtpOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly userId: 'userId';
    readonly codeHash: 'codeHash';
};
export type OtpOrderByRelevanceFieldEnum = (typeof OtpOrderByRelevanceFieldEnum)[keyof typeof OtpOrderByRelevanceFieldEnum];
export declare const RolePermissionOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly roleId: 'roleId';
    readonly permissionId: 'permissionId';
};
export type RolePermissionOrderByRelevanceFieldEnum = (typeof RolePermissionOrderByRelevanceFieldEnum)[keyof typeof RolePermissionOrderByRelevanceFieldEnum];
export declare const PermissionOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly code: 'code';
    readonly name: 'name';
    readonly description: 'description';
    readonly module: 'module';
    readonly resource: 'resource';
    readonly action: 'action';
    readonly group: 'group';
};
export type PermissionOrderByRelevanceFieldEnum = (typeof PermissionOrderByRelevanceFieldEnum)[keyof typeof PermissionOrderByRelevanceFieldEnum];
export declare const RoleOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly code: 'code';
    readonly name: 'name';
    readonly description: 'description';
};
export type RoleOrderByRelevanceFieldEnum = (typeof RoleOrderByRelevanceFieldEnum)[keyof typeof RoleOrderByRelevanceFieldEnum];
export declare const UserOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly firstName: 'firstName';
    readonly lastName: 'lastName';
    readonly otherNames: 'otherNames';
    readonly email: 'email';
    readonly phone: 'phone';
    readonly passwordHash: 'passwordHash';
    readonly primaryLocationId: 'primaryLocationId';
};
export type UserOrderByRelevanceFieldEnum = (typeof UserOrderByRelevanceFieldEnum)[keyof typeof UserOrderByRelevanceFieldEnum];
export declare const SessionOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly jti: 'jti';
    readonly userId: 'userId';
    readonly membershipId: 'membershipId';
    readonly locationId: 'locationId';
    readonly currentTokenHash: 'currentTokenHash';
    readonly userAgent: 'userAgent';
    readonly ipAddress: 'ipAddress';
};
export type SessionOrderByRelevanceFieldEnum = (typeof SessionOrderByRelevanceFieldEnum)[keyof typeof SessionOrderByRelevanceFieldEnum];
export declare const AdmissionOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly patientId: 'patientId';
    readonly encounterId: 'encounterId';
    readonly bedId: 'bedId';
    readonly admittedById: 'admittedById';
    readonly dischargedById: 'dischargedById';
    readonly admissionReason: 'admissionReason';
    readonly dischargeSummary: 'dischargeSummary';
};
export type AdmissionOrderByRelevanceFieldEnum = (typeof AdmissionOrderByRelevanceFieldEnum)[keyof typeof AdmissionOrderByRelevanceFieldEnum];
export declare const JsonNullValueFilter: {
    readonly DbNull: runtime.DbNullClass;
    readonly JsonNull: runtime.JsonNullClass;
    readonly AnyNull: runtime.AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
export declare const QueryMode: {
    readonly default: 'default';
    readonly insensitive: 'insensitive';
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const AppointmentOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly patientId: 'patientId';
    readonly locationId: 'locationId';
    readonly departmentId: 'departmentId';
    readonly clinicianId: 'clinicianId';
    readonly reason: 'reason';
    readonly notes: 'notes';
};
export type AppointmentOrderByRelevanceFieldEnum = (typeof AppointmentOrderByRelevanceFieldEnum)[keyof typeof AppointmentOrderByRelevanceFieldEnum];
export declare const DiagnosesOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly encounterId: 'encounterId';
    readonly patientId: 'patientId';
    readonly code: 'code';
    readonly name: 'name';
    readonly notes: 'notes';
};
export type DiagnosesOrderByRelevanceFieldEnum = (typeof DiagnosesOrderByRelevanceFieldEnum)[keyof typeof DiagnosesOrderByRelevanceFieldEnum];
export declare const EncounterOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly patientId: 'patientId';
    readonly appointmentId: 'appointmentId';
    readonly locationId: 'locationId';
    readonly departmentId: 'departmentId';
    readonly clinicianId: 'clinicianId';
    readonly chiefComplaint: 'chiefComplaint';
    readonly history: 'history';
    readonly examinationNotes: 'examinationNotes';
    readonly assessment: 'assessment';
    readonly plan: 'plan';
};
export type EncounterOrderByRelevanceFieldEnum = (typeof EncounterOrderByRelevanceFieldEnum)[keyof typeof EncounterOrderByRelevanceFieldEnum];
export declare const PrescriptionOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly encounterId: 'encounterId';
    readonly prescribedById: 'prescribedById';
    readonly notes: 'notes';
    readonly status: 'status';
};
export type PrescriptionOrderByRelevanceFieldEnum = (typeof PrescriptionOrderByRelevanceFieldEnum)[keyof typeof PrescriptionOrderByRelevanceFieldEnum];
export declare const PrescriptionItemOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly prescriptionId: 'prescriptionId';
    readonly medicationId: 'medicationId';
    readonly medicationName: 'medicationName';
    readonly dosage: 'dosage';
    readonly frequency: 'frequency';
    readonly instructions: 'instructions';
};
export type PrescriptionItemOrderByRelevanceFieldEnum = (typeof PrescriptionItemOrderByRelevanceFieldEnum)[keyof typeof PrescriptionItemOrderByRelevanceFieldEnum];
export declare const QueueSequenceOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly locationId: 'locationId';
};
export type QueueSequenceOrderByRelevanceFieldEnum = (typeof QueueSequenceOrderByRelevanceFieldEnum)[keyof typeof QueueSequenceOrderByRelevanceFieldEnum];
export declare const VitalSignOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly encounterId: 'encounterId';
    readonly patientId: 'patientId';
};
export type VitalSignOrderByRelevanceFieldEnum = (typeof VitalSignOrderByRelevanceFieldEnum)[keyof typeof VitalSignOrderByRelevanceFieldEnum];
export declare const InvoiceOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly patientId: 'patientId';
    readonly locationId: 'locationId';
    readonly subscriptionId: 'subscriptionId';
    readonly invoiceNo: 'invoiceNo';
    readonly notes: 'notes';
    readonly createdById: 'createdById';
};
export type InvoiceOrderByRelevanceFieldEnum = (typeof InvoiceOrderByRelevanceFieldEnum)[keyof typeof InvoiceOrderByRelevanceFieldEnum];
export declare const InvoiceItemOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly invoiceId: 'invoiceId';
    readonly description: 'description';
    readonly itemType: 'itemType';
};
export type InvoiceItemOrderByRelevanceFieldEnum = (typeof InvoiceItemOrderByRelevanceFieldEnum)[keyof typeof InvoiceItemOrderByRelevanceFieldEnum];
export declare const PaymentOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly invoiceId: 'invoiceId';
    readonly locationId: 'locationId';
    readonly patientId: 'patientId';
    readonly subscriptionId: 'subscriptionId';
    readonly internalRef: 'internalRef';
    readonly providerTransactionRef: 'providerTransactionRef';
    readonly renewalKey: 'renewalKey';
    readonly refundReason: 'refundReason';
    readonly webhookEventId: 'webhookEventId';
    readonly createdById: 'createdById';
};
export type PaymentOrderByRelevanceFieldEnum = (typeof PaymentOrderByRelevanceFieldEnum)[keyof typeof PaymentOrderByRelevanceFieldEnum];
export declare const InventoryItemOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly locationId: 'locationId';
    readonly code: 'code';
    readonly name: 'name';
    readonly description: 'description';
    readonly unitOfMeasure: 'unitOfMeasure';
};
export type InventoryItemOrderByRelevanceFieldEnum = (typeof InventoryItemOrderByRelevanceFieldEnum)[keyof typeof InventoryItemOrderByRelevanceFieldEnum];
export declare const StockMovementOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly inventoryItemId: 'inventoryItemId';
    readonly locationId: 'locationId';
    readonly referenceNo: 'referenceNo';
    readonly notes: 'notes';
    readonly createdById: 'createdById';
};
export type StockMovementOrderByRelevanceFieldEnum = (typeof StockMovementOrderByRelevanceFieldEnum)[keyof typeof StockMovementOrderByRelevanceFieldEnum];
export declare const LabOrderOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly encounterId: 'encounterId';
    readonly orderedById: 'orderedById';
    readonly locationId: 'locationId';
    readonly status: 'status';
    readonly notes: 'notes';
};
export type LabOrderOrderByRelevanceFieldEnum = (typeof LabOrderOrderByRelevanceFieldEnum)[keyof typeof LabOrderOrderByRelevanceFieldEnum];
export declare const LabOrderItemOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly labOrderId: 'labOrderId';
    readonly labTestCatalogId: 'labTestCatalogId';
    readonly result: 'result';
    readonly resultValue: 'resultValue';
    readonly unit: 'unit';
    readonly referenceRange: 'referenceRange';
    readonly status: 'status';
};
export type LabOrderItemOrderByRelevanceFieldEnum = (typeof LabOrderItemOrderByRelevanceFieldEnum)[keyof typeof LabOrderItemOrderByRelevanceFieldEnum];
export declare const LabTestCatalogOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly code: 'code';
    readonly name: 'name';
    readonly description: 'description';
    readonly category: 'category';
};
export type LabTestCatalogOrderByRelevanceFieldEnum = (typeof LabTestCatalogOrderByRelevanceFieldEnum)[keyof typeof LabTestCatalogOrderByRelevanceFieldEnum];
export declare const DepartmentOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly locationId: 'locationId';
    readonly code: 'code';
    readonly name: 'name';
    readonly description: 'description';
};
export type DepartmentOrderByRelevanceFieldEnum = (typeof DepartmentOrderByRelevanceFieldEnum)[keyof typeof DepartmentOrderByRelevanceFieldEnum];
export declare const LocationOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly parentLocationId: 'parentLocationId';
    readonly code: 'code';
    readonly name: 'name';
    readonly country: 'country';
    readonly stateProvince: 'stateProvince';
    readonly city: 'city';
    readonly addressLine1: 'addressLine1';
    readonly addressLine2: 'addressLine2';
    readonly postalCode: 'postalCode';
    readonly timezone: 'timezone';
    readonly memberCreatedById: 'memberCreatedById';
    readonly phone: 'phone';
    readonly email: 'email';
};
export type LocationOrderByRelevanceFieldEnum = (typeof LocationOrderByRelevanceFieldEnum)[keyof typeof LocationOrderByRelevanceFieldEnum];
export declare const RoomOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly wardId: 'wardId';
    readonly code: 'code';
    readonly name: 'name';
    readonly roomType: 'roomType';
};
export type RoomOrderByRelevanceFieldEnum = (typeof RoomOrderByRelevanceFieldEnum)[keyof typeof RoomOrderByRelevanceFieldEnum];
export declare const BedOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly roomId: 'roomId';
    readonly code: 'code';
};
export type BedOrderByRelevanceFieldEnum = (typeof BedOrderByRelevanceFieldEnum)[keyof typeof BedOrderByRelevanceFieldEnum];
export declare const StaffProfileOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly membershipId: 'membershipId';
    readonly employeeNo: 'employeeNo';
    readonly locationId: 'locationId';
    readonly departmentId: 'departmentId';
    readonly jobTitle: 'jobTitle';
    readonly specialty: 'specialty';
    readonly licenseNumber: 'licenseNumber';
    readonly employmentType: 'employmentType';
};
export type StaffProfileOrderByRelevanceFieldEnum = (typeof StaffProfileOrderByRelevanceFieldEnum)[keyof typeof StaffProfileOrderByRelevanceFieldEnum];
export declare const StaffAssignmentOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly staffProfileId: 'staffProfileId';
    readonly locationId: 'locationId';
    readonly departmentId: 'departmentId';
};
export type StaffAssignmentOrderByRelevanceFieldEnum = (typeof StaffAssignmentOrderByRelevanceFieldEnum)[keyof typeof StaffAssignmentOrderByRelevanceFieldEnum];
export declare const WardOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly locationId: 'locationId';
    readonly code: 'code';
    readonly name: 'name';
    readonly wardType: 'wardType';
};
export type WardOrderByRelevanceFieldEnum = (typeof WardOrderByRelevanceFieldEnum)[keyof typeof WardOrderByRelevanceFieldEnum];
export declare const AllergyOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly patientId: 'patientId';
    readonly substance: 'substance';
    readonly reaction: 'reaction';
};
export type AllergyOrderByRelevanceFieldEnum = (typeof AllergyOrderByRelevanceFieldEnum)[keyof typeof AllergyOrderByRelevanceFieldEnum];
export declare const EmergencyContactOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly patientId: 'patientId';
    readonly fullName: 'fullName';
    readonly relationship: 'relationship';
    readonly phone: 'phone';
    readonly email: 'email';
    readonly address: 'address';
};
export type EmergencyContactOrderByRelevanceFieldEnum = (typeof EmergencyContactOrderByRelevanceFieldEnum)[keyof typeof EmergencyContactOrderByRelevanceFieldEnum];
export declare const InsurancePolicyOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly patientId: 'patientId';
    readonly providerName: 'providerName';
    readonly planName: 'planName';
    readonly policyNumber: 'policyNumber';
    readonly memberNumber: 'memberNumber';
    readonly groupNumber: 'groupNumber';
};
export type InsurancePolicyOrderByRelevanceFieldEnum = (typeof InsurancePolicyOrderByRelevanceFieldEnum)[keyof typeof InsurancePolicyOrderByRelevanceFieldEnum];
export declare const PatientOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly medicalRecordNo: 'medicalRecordNo';
    readonly firstName: 'firstName';
    readonly lastName: 'lastName';
    readonly otherNames: 'otherNames';
    readonly maritalStatus: 'maritalStatus';
    readonly bloodGroup: 'bloodGroup';
    readonly genotype: 'genotype';
    readonly email: 'email';
    readonly phone: 'phone';
    readonly address: 'address';
    readonly country: 'country';
    readonly stateProvince: 'stateProvince';
    readonly city: 'city';
    readonly postalCode: 'postalCode';
    readonly nationality: 'nationality';
    readonly language: 'language';
    readonly religion: 'religion';
    readonly registeredByMembershipId: 'registeredByMembershipId';
    readonly primaryLocationId: 'primaryLocationId';
};
export type PatientOrderByRelevanceFieldEnum = (typeof PatientOrderByRelevanceFieldEnum)[keyof typeof PatientOrderByRelevanceFieldEnum];
export declare const DispenseRecordOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly prescriptionId: 'prescriptionId';
    readonly locationId: 'locationId';
    readonly dispensedById: 'dispensedById';
    readonly notes: 'notes';
};
export type DispenseRecordOrderByRelevanceFieldEnum = (typeof DispenseRecordOrderByRelevanceFieldEnum)[keyof typeof DispenseRecordOrderByRelevanceFieldEnum];
export declare const DispenseItemOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly dispenseRecordId: 'dispenseRecordId';
    readonly prescriptionItemId: 'prescriptionItemId';
    readonly medicationId: 'medicationId';
    readonly inventoryItemId: 'inventoryItemId';
    readonly stockMovementId: 'stockMovementId';
    readonly batchNo: 'batchNo';
};
export type DispenseItemOrderByRelevanceFieldEnum = (typeof DispenseItemOrderByRelevanceFieldEnum)[keyof typeof DispenseItemOrderByRelevanceFieldEnum];
export declare const MedicationOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly code: 'code';
    readonly name: 'name';
    readonly genericName: 'genericName';
    readonly form: 'form';
    readonly strength: 'strength';
    readonly unit: 'unit';
};
export type MedicationOrderByRelevanceFieldEnum = (typeof MedicationOrderByRelevanceFieldEnum)[keyof typeof MedicationOrderByRelevanceFieldEnum];
export declare const RadiologyOrderOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly encounterId: 'encounterId';
    readonly orderedById: 'orderedById';
    readonly locationId: 'locationId';
    readonly status: 'status';
    readonly notes: 'notes';
};
export type RadiologyOrderOrderByRelevanceFieldEnum = (typeof RadiologyOrderOrderByRelevanceFieldEnum)[keyof typeof RadiologyOrderOrderByRelevanceFieldEnum];
export declare const RadiologyOrderItemOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly radiologyOrderId: 'radiologyOrderId';
    readonly radiologyTestCatalogId: 'radiologyTestCatalogId';
    readonly resultSummary: 'resultSummary';
    readonly reportUrl: 'reportUrl';
    readonly status: 'status';
};
export type RadiologyOrderItemOrderByRelevanceFieldEnum = (typeof RadiologyOrderItemOrderByRelevanceFieldEnum)[keyof typeof RadiologyOrderItemOrderByRelevanceFieldEnum];
export declare const RadiologyTestCatalogOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly code: 'code';
    readonly name: 'name';
    readonly description: 'description';
    readonly modality: 'modality';
};
export type RadiologyTestCatalogOrderByRelevanceFieldEnum = (typeof RadiologyTestCatalogOrderByRelevanceFieldEnum)[keyof typeof RadiologyTestCatalogOrderByRelevanceFieldEnum];
export declare const AuditLogOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly actorUserId: 'actorUserId';
    readonly entityType: 'entityType';
    readonly entityId: 'entityId';
    readonly summary: 'summary';
    readonly ipAddress: 'ipAddress';
    readonly userAgent: 'userAgent';
};
export type AuditLogOrderByRelevanceFieldEnum = (typeof AuditLogOrderByRelevanceFieldEnum)[keyof typeof AuditLogOrderByRelevanceFieldEnum];
export declare const NotificationOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly userId: 'userId';
    readonly title: 'title';
    readonly body: 'body';
};
export type NotificationOrderByRelevanceFieldEnum = (typeof NotificationOrderByRelevanceFieldEnum)[keyof typeof NotificationOrderByRelevanceFieldEnum];
export declare const FileAttachmentOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly fileName: 'fileName';
    readonly originalName: 'originalName';
    readonly mimeType: 'mimeType';
    readonly url: 'url';
    readonly storageKey: 'storageKey';
    readonly entityType: 'entityType';
    readonly entityId: 'entityId';
    readonly uploadedById: 'uploadedById';
};
export type FileAttachmentOrderByRelevanceFieldEnum = (typeof FileAttachmentOrderByRelevanceFieldEnum)[keyof typeof FileAttachmentOrderByRelevanceFieldEnum];
export declare const TenantSettingOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly key: 'key';
};
export type TenantSettingOrderByRelevanceFieldEnum = (typeof TenantSettingOrderByRelevanceFieldEnum)[keyof typeof TenantSettingOrderByRelevanceFieldEnum];
export declare const SubscriptionPlanOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly name: 'name';
    readonly description: 'description';
};
export type SubscriptionPlanOrderByRelevanceFieldEnum = (typeof SubscriptionPlanOrderByRelevanceFieldEnum)[keyof typeof SubscriptionPlanOrderByRelevanceFieldEnum];
export declare const PlanPriceOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly planId: 'planId';
};
export type PlanPriceOrderByRelevanceFieldEnum = (typeof PlanPriceOrderByRelevanceFieldEnum)[keyof typeof PlanPriceOrderByRelevanceFieldEnum];
export declare const PlanPriceProviderOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly planPriceId: 'planPriceId';
    readonly providerPriceId: 'providerPriceId';
};
export type PlanPriceProviderOrderByRelevanceFieldEnum = (typeof PlanPriceProviderOrderByRelevanceFieldEnum)[keyof typeof PlanPriceProviderOrderByRelevanceFieldEnum];
export declare const PlanLimitOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly planId: 'planId';
};
export type PlanLimitOrderByRelevanceFieldEnum = (typeof PlanLimitOrderByRelevanceFieldEnum)[keyof typeof PlanLimitOrderByRelevanceFieldEnum];
export declare const PlanFeatureOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly planId: 'planId';
};
export type PlanFeatureOrderByRelevanceFieldEnum = (typeof PlanFeatureOrderByRelevanceFieldEnum)[keyof typeof PlanFeatureOrderByRelevanceFieldEnum];
export declare const TenantSubscriptionOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly tenantId: 'tenantId';
    readonly planId: 'planId';
    readonly planPriceId: 'planPriceId';
    readonly pendingPlanId: 'pendingPlanId';
    readonly pendingPlanPriceId: 'pendingPlanPriceId';
};
export type TenantSubscriptionOrderByRelevanceFieldEnum = (typeof TenantSubscriptionOrderByRelevanceFieldEnum)[keyof typeof TenantSubscriptionOrderByRelevanceFieldEnum];
export declare const SubscriptionProviderOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly subscriptionId: 'subscriptionId';
    readonly authorizationCode: 'authorizationCode';
    readonly providerSubscriptionId: 'providerSubscriptionId';
    readonly providerCustomerId: 'providerCustomerId';
    readonly providerPriceId: 'providerPriceId';
    readonly paymentMethodId: 'paymentMethodId';
    readonly cardBrand: 'cardBrand';
    readonly cardLast4: 'cardLast4';
};
export type SubscriptionProviderOrderByRelevanceFieldEnum = (typeof SubscriptionProviderOrderByRelevanceFieldEnum)[keyof typeof SubscriptionProviderOrderByRelevanceFieldEnum];
export declare const PaymentWebhookEventOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly providerEventId: 'providerEventId';
    readonly eventType: 'eventType';
    readonly errorMessage: 'errorMessage';
};
export type PaymentWebhookEventOrderByRelevanceFieldEnum = (typeof PaymentWebhookEventOrderByRelevanceFieldEnum)[keyof typeof PaymentWebhookEventOrderByRelevanceFieldEnum];
export declare const TenantSubscriptionEventOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly subscriptionId: 'subscriptionId';
    readonly tenantId: 'tenantId';
    readonly fromPlanId: 'fromPlanId';
    readonly toPlanId: 'toPlanId';
    readonly fromPlanPriceId: 'fromPlanPriceId';
    readonly toPlanPriceId: 'toPlanPriceId';
    readonly triggeredBy: 'triggeredBy';
    readonly reason: 'reason';
};
export type TenantSubscriptionEventOrderByRelevanceFieldEnum = (typeof TenantSubscriptionEventOrderByRelevanceFieldEnum)[keyof typeof TenantSubscriptionEventOrderByRelevanceFieldEnum];
export declare const TenantOrderByRelevanceFieldEnum: {
    readonly id: 'id';
    readonly name: 'name';
    readonly slug: 'slug';
    readonly legalName: 'legalName';
    readonly logoUrl: 'logoUrl';
    readonly email: 'email';
    readonly phone: 'phone';
    readonly website: 'website';
    readonly defaultTimezone: 'defaultTimezone';
    readonly defaultLocale: 'defaultLocale';
    readonly currentSubscriptionId: 'currentSubscriptionId';
};
export type TenantOrderByRelevanceFieldEnum = (typeof TenantOrderByRelevanceFieldEnum)[keyof typeof TenantOrderByRelevanceFieldEnum];
export declare const MrnSequenceOrderByRelevanceFieldEnum: {
    readonly tenantId: 'tenantId';
};
export type MrnSequenceOrderByRelevanceFieldEnum = (typeof MrnSequenceOrderByRelevanceFieldEnum)[keyof typeof MrnSequenceOrderByRelevanceFieldEnum];
/**
 * Field references
 */
/**
 * Reference to a field of type 'String'
 */
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>;
/**
 * Reference to a field of type 'MembershipType'
 */
export type EnumMembershipTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MembershipType'>;
/**
 * Reference to a field of type 'MembershipStatus'
 */
export type EnumMembershipStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MembershipStatus'>;
/**
 * Reference to a field of type 'DateTime'
 */
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>;
/**
 * Reference to a field of type 'InviteStatus'
 */
export type EnumInviteStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InviteStatus'>;
/**
 * Reference to a field of type 'OtpPurpose'
 */
export type EnumOtpPurposeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OtpPurpose'>;
/**
 * Reference to a field of type 'Int'
 */
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>;
/**
 * Reference to a field of type 'Boolean'
 */
export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>;
/**
 * Reference to a field of type 'UserStatus'
 */
export type EnumUserStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserStatus'>;
/**
 * Reference to a field of type 'SessionRevokedReason'
 */
export type EnumSessionRevokedReasonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SessionRevokedReason'>;
/**
 * Reference to a field of type 'AdmissionStatus'
 */
export type EnumAdmissionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AdmissionStatus'>;
/**
 * Reference to a field of type 'AppointmentStatus'
 */
export type EnumAppointmentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AppointmentStatus'>;
/**
 * Reference to a field of type 'Json'
 */
export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>;
/**
 * Reference to a field of type 'QueryMode'
 */
export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>;
/**
 * Reference to a field of type 'DiagnosesType'
 */
export type EnumDiagnosesTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DiagnosesType'>;
/**
 * Reference to a field of type 'EncounterType'
 */
export type EnumEncounterTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EncounterType'>;
/**
 * Reference to a field of type 'EncounterStatus'
 */
export type EnumEncounterStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EncounterStatus'>;
/**
 * Reference to a field of type 'Decimal'
 */
export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>;
/**
 * Reference to a field of type 'InvoiceStatus'
 */
export type EnumInvoiceStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InvoiceStatus'>;
/**
 * Reference to a field of type 'Currency'
 */
export type EnumCurrencyFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Currency'>;
/**
 * Reference to a field of type 'PaymentProvider'
 */
export type EnumPaymentProviderFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentProvider'>;
/**
 * Reference to a field of type 'PaymentStatus'
 */
export type EnumPaymentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentStatus'>;
/**
 * Reference to a field of type 'PaymentMethod'
 */
export type EnumPaymentMethodFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentMethod'>;
/**
 * Reference to a field of type 'InventoryItemType'
 */
export type EnumInventoryItemTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InventoryItemType'>;
/**
 * Reference to a field of type 'StockMovementType'
 */
export type EnumStockMovementTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StockMovementType'>;
/**
 * Reference to a field of type 'LocationStatus'
 */
export type EnumLocationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LocationStatus'>;
/**
 * Reference to a field of type 'LocationType'
 */
export type EnumLocationTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LocationType'>;
/**
 * Reference to a field of type 'Float'
 */
export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>;
/**
 * Reference to a field of type 'BedStatus'
 */
export type EnumBedStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BedStatus'>;
/**
 * Reference to a field of type 'AllergySeverity'
 */
export type EnumAllergySeverityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AllergySeverity'>;
/**
 * Reference to a field of type 'Sex'
 */
export type EnumSexFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Sex'>;
/**
 * Reference to a field of type 'Gender'
 */
export type EnumGenderFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Gender'>;
/**
 * Reference to a field of type 'PatientStatus'
 */
export type EnumPatientStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PatientStatus'>;
/**
 * Reference to a field of type 'DispenseStatus'
 */
export type EnumDispenseStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DispenseStatus'>;
/**
 * Reference to a field of type 'AuditAction'
 */
export type EnumAuditActionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AuditAction'>;
/**
 * Reference to a field of type 'NotificationChannel'
 */
export type EnumNotificationChannelFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'NotificationChannel'>;
/**
 * Reference to a field of type 'PlanTier'
 */
export type EnumPlanTierFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PlanTier'>;
/**
 * Reference to a field of type 'BillingInterval'
 */
export type EnumBillingIntervalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BillingInterval'>;
/**
 * Reference to a field of type 'PaymentProviderStatus'
 */
export type EnumPaymentProviderStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentProviderStatus'>;
/**
 * Reference to a field of type 'LimitKey'
 */
export type EnumLimitKeyFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LimitKey'>;
/**
 * Reference to a field of type 'FeatureKey'
 */
export type EnumFeatureKeyFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'FeatureKey'>;
/**
 * Reference to a field of type 'SubscriptionStatus'
 */
export type EnumSubscriptionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SubscriptionStatus'>;
/**
 * Reference to a field of type 'PendingChangeType'
 */
export type EnumPendingChangeTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PendingChangeType'>;
/**
 * Reference to a field of type 'WebhookStatus'
 */
export type EnumWebhookStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WebhookStatus'>;
/**
 * Reference to a field of type 'SubscriptionEventType'
 */
export type EnumSubscriptionEventTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SubscriptionEventType'>;
/**
 * Reference to a field of type 'TenantStatus'
 */
export type EnumTenantStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TenantStatus'>;
/**
 * Batch Payload for updateMany & deleteMany & createMany
 */
export type BatchPayload = {
    count: number;
};
export declare const defineExtension: runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>;
export type DefaultPrismaClient = PrismaClient;
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal';
export type PrismaClientOptions = ({
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-pg`.
     */
    adapter: runtime.SqlDriverAdapterFactory;
    accelerateUrl?: never;
} | {
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl: string;
    adapter?: never;
}) & {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat;
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     *
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     *
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     *
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[];
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: TransactionIsolationLevel;
    };
    /**
     * Global configuration for omitting model fields by default.
     *
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: GlobalOmitConfig;
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     *
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[];
};
export type GlobalOmitConfig = {
    membership?: Prisma.MembershipOmit;
    membershipRole?: Prisma.MembershipRoleOmit;
    membershipInvite?: Prisma.MembershipInviteOmit;
    membershipInviteRole?: Prisma.MembershipInviteRoleOmit;
    otp?: Prisma.OtpOmit;
    rolePermission?: Prisma.RolePermissionOmit;
    permission?: Prisma.PermissionOmit;
    role?: Prisma.RoleOmit;
    user?: Prisma.UserOmit;
    session?: Prisma.SessionOmit;
    admission?: Prisma.AdmissionOmit;
    appointment?: Prisma.AppointmentOmit;
    diagnoses?: Prisma.DiagnosesOmit;
    encounter?: Prisma.EncounterOmit;
    prescription?: Prisma.PrescriptionOmit;
    prescriptionItem?: Prisma.PrescriptionItemOmit;
    queueSequence?: Prisma.QueueSequenceOmit;
    vitalSign?: Prisma.VitalSignOmit;
    invoice?: Prisma.InvoiceOmit;
    invoiceItem?: Prisma.InvoiceItemOmit;
    payment?: Prisma.PaymentOmit;
    inventoryItem?: Prisma.InventoryItemOmit;
    stockMovement?: Prisma.StockMovementOmit;
    labOrder?: Prisma.LabOrderOmit;
    labOrderItem?: Prisma.LabOrderItemOmit;
    labTestCatalog?: Prisma.LabTestCatalogOmit;
    department?: Prisma.DepartmentOmit;
    location?: Prisma.LocationOmit;
    room?: Prisma.RoomOmit;
    bed?: Prisma.BedOmit;
    staffProfile?: Prisma.StaffProfileOmit;
    staffAssignment?: Prisma.StaffAssignmentOmit;
    ward?: Prisma.WardOmit;
    allergy?: Prisma.AllergyOmit;
    emergencyContact?: Prisma.EmergencyContactOmit;
    insurancePolicy?: Prisma.InsurancePolicyOmit;
    patient?: Prisma.PatientOmit;
    dispenseRecord?: Prisma.DispenseRecordOmit;
    dispenseItem?: Prisma.DispenseItemOmit;
    medication?: Prisma.MedicationOmit;
    radiologyOrder?: Prisma.RadiologyOrderOmit;
    radiologyOrderItem?: Prisma.RadiologyOrderItemOmit;
    radiologyTestCatalog?: Prisma.RadiologyTestCatalogOmit;
    auditLog?: Prisma.AuditLogOmit;
    notification?: Prisma.NotificationOmit;
    fileAttachment?: Prisma.FileAttachmentOmit;
    tenantSetting?: Prisma.TenantSettingOmit;
    subscriptionPlan?: Prisma.SubscriptionPlanOmit;
    planPrice?: Prisma.PlanPriceOmit;
    planPriceProvider?: Prisma.PlanPriceProviderOmit;
    planLimit?: Prisma.PlanLimitOmit;
    planFeature?: Prisma.PlanFeatureOmit;
    tenantSubscription?: Prisma.TenantSubscriptionOmit;
    subscriptionProvider?: Prisma.SubscriptionProviderOmit;
    paymentWebhookEvent?: Prisma.PaymentWebhookEventOmit;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventOmit;
    tenant?: Prisma.TenantOmit;
    mrnSequence?: Prisma.MrnSequenceOmit;
};
export type LogLevel = 'info' | 'query' | 'warn' | 'error';
export type LogDefinition = {
    level: LogLevel;
    emit: 'stdout' | 'event';
};
export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;
export type GetLogType<T> = CheckIsLogLevel<T extends LogDefinition ? T['level'] : T>;
export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition> ? GetLogType<T[number]> : never;
export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
};
export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
};
export type PrismaAction = 'findUnique' | 'findUniqueOrThrow' | 'findMany' | 'findFirst' | 'findFirstOrThrow' | 'create' | 'createMany' | 'createManyAndReturn' | 'update' | 'updateMany' | 'updateManyAndReturn' | 'upsert' | 'delete' | 'deleteMany' | 'executeRaw' | 'queryRaw' | 'aggregate' | 'count' | 'runCommandRaw' | 'findRaw' | 'groupBy';
/**
 * `PrismaClient` proxy available in interactive transactions.
 */
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>;
//# sourceMappingURL=prismaNamespace.d.ts.map