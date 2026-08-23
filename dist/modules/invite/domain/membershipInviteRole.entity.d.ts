export interface InviteRoleProps {
    id: string;
    membershipInviteId: string;
    roleId: string;
    locationId?: string;
    role: {
        name: string | null;
    };
}
export declare class MembershipInviteRole {
    private props;
    private constructor();
    static create(input: {
        membershipInviteId: string;
        roleId: string;
        locationId?: string;
    }): MembershipInviteRole;
    static reconstitute(props: InviteRoleProps): MembershipInviteRole;
    get id(): string;
    get roleId(): string;
    get locationId(): string | undefined;
    get role(): {
        name: string | null;
    };
    get membershipInviteId(): string;
    toProps(): Readonly<InviteRoleProps>;
}
//# sourceMappingURL=membershipInviteRole.entity.d.ts.map