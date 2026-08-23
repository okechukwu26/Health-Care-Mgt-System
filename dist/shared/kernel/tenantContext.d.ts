interface RequestContext {
    tenantId: string;
    userId?: string;
    membershipId?: string;
}
export declare function runWithTenantContext<T>(context: RequestContext, fn: () => Promise<T> | T): Promise<T> | T;
export declare function currentTenantId(): string;
export declare function currentUserId(): string | undefined;
export declare function currenMembershipId(): string | undefined;
export {};
//# sourceMappingURL=tenantContext.d.ts.map