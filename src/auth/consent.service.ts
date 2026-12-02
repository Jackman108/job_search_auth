import { Injectable } from '@nestjs/common';
import { PrismaService } from '@prisma/prisma.service';
import { CONSENT_TYPES, LEGAL_DOC_VERSION, type ConsentType } from './consent.constants';

export type ConsentMeta = {
    ip?: string | null;
    userAgent?: string | null;
};

@Injectable()
export class ConsentService {
    constructor(private readonly prisma: PrismaService) {}

    async record(userId: string, type: ConsentType, version: string, meta: ConsentMeta = {}) {
        return this.prisma.consent.create({
            data: {
                userId,
                type,
                version,
                accepted: true,
                ip: meta.ip ?? null,
                userAgent: meta.userAgent ?? null,
            },
        });
    }

    async recordRegistrationBundle(userId: string, meta: ConsentMeta) {
        const version = LEGAL_DOC_VERSION;
        await Promise.all([
            this.record(userId, CONSENT_TYPES.privacy, version, meta),
            this.record(userId, CONSENT_TYPES.terms, version, meta),
            this.record(userId, CONSENT_TYPES.pdn, version, meta),
        ]);
    }

    async recordHh(userId: string, meta: ConsentMeta) {
        return this.record(userId, CONSENT_TYPES.hh, LEGAL_DOC_VERSION, meta);
    }

    async listForUser(userId: string) {
        return this.prisma.consent.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
    }
}
