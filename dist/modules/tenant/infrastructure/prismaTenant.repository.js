import { db } from "../../../shared/kernel/prisma";
import { Tenant, } from "../domain/tenant.entity";
import { TenantNotFoundError } from "../domain/tenant.errors";
export class PrismaTenantRepository {
    async findById(id) {
        const row = await db().tenant.findUnique({
            where: { id },
            include: {
                currentSubscription: true,
            },
        });
        return row ? this.toDomain(row) : null;
    }
    async findBySlug(slug) {
        const row = await db().tenant.findUnique({
            where: { slug },
            include: {
                currentSubscription: true,
            },
        });
        return row ? this.toDomain(row) : null;
    }
    async save(tenant) {
        const props = tenant.toProps();
        await db().tenant.upsert({
            where: { id: props.id },
            create: {
                id: props.id,
                name: props.name,
                slug: props.slug,
                status: props.status,
                defaultCurrency: props.defaultCurrency,
                defaultTimezone: props.defaultTimezone,
                defaultLocale: props.defaultLocale,
                currentSubscriptionId: props.currentSubscriptionId,
            },
            update: {
                name: props.name,
                status: props.status,
                updatedAt: props.updatedAt,
                currentSubscriptionId: props.currentSubscriptionId,
            },
        });
    }
    toDomain(row) {
        const props = {
            id: row.id,
            name: row.name,
            slug: row.slug,
            status: row.status,
            defaultCurrency: row.defaultCurrency,
            defaultTimezone: row.defaultTimezone,
            defaultLocale: row.defaultLocale,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
            legalName: row.legalName,
            logoUrl: row.logoUrl,
            currentSubscriptionId: row.currentSubscriptionId,
            currentSubscription: this.toSubscriptionSnapshot(row.currentSubscription),
        };
        return Tenant.reconstitute(props);
    }
    toSubscriptionSnapshot(row) {
        if (!row)
            return null;
        return {
            id: row.id,
            planCode: row.planCode,
            status: row.status,
            trialEndsAt: row.trialEndsAt,
            currentPeriodEndsAt: row.currentPeriodEndsAt,
        };
    }
    async update(id, data) {
        try {
            const row = await db().tenant.update({
                where: { id },
                // spreading `data` directly is safe here because TenantUpdateInput
                // is already restricted to profile fields at the type level —
                // status/id/slug/createdAt can't slip in even by mistake.
                data: { ...data, updatedAt: new Date() },
                include: { currentSubscription: true },
            });
            return this.toDomain(row);
        }
        catch (err) {
            // P2025 = Prisma "record not found" on update
            if (err &&
                typeof err === "object" &&
                "code" in err &&
                err.code === "P2025") {
                throw new TenantNotFoundError(id);
            }
            throw err;
        }
    }
}
//# sourceMappingURL=prismaTenant.repository.js.map