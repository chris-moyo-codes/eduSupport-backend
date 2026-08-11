import { HealthCheckService, MemoryHealthIndicator } from '@nestjs/terminus';
import { PrismaService } from '../database/prisma.service';
import { RedisService } from '../database/redis.service';
export declare class HealthController {
    private health;
    private memory;
    private prisma;
    private redis;
    constructor(health: HealthCheckService, memory: MemoryHealthIndicator, prisma: PrismaService, redis: RedisService);
    check(): Promise<import("@nestjs/terminus").HealthCheckResult<import("@nestjs/terminus").HealthIndicatorResult<string, import("@nestjs/terminus").HealthIndicatorStatus, Record<string, any>> & import("@nestjs/terminus").HealthIndicatorResult<"memory_heap">, Partial<import("@nestjs/terminus").HealthIndicatorResult<string, import("@nestjs/terminus").HealthIndicatorStatus, Record<string, any>> & import("@nestjs/terminus").HealthIndicatorResult<"memory_heap">> | undefined, Partial<import("@nestjs/terminus").HealthIndicatorResult<string, import("@nestjs/terminus").HealthIndicatorStatus, Record<string, any>> & import("@nestjs/terminus").HealthIndicatorResult<"memory_heap">> | undefined>>;
    checkReady(): Promise<import("@nestjs/terminus").HealthCheckResult<(import("@nestjs/terminus").HealthIndicatorResult<string, import("@nestjs/terminus").HealthIndicatorStatus, Record<string, any>> & ({
        redis: {
            status: "up";
            message?: undefined;
        };
    } | {
        redis: {
            status: "down";
            message: string;
        };
    })) & ({
        prisma: {
            status: "up";
            message?: undefined;
        };
    } | {
        prisma: {
            status: "down";
            message: string;
        };
    }), Partial<(import("@nestjs/terminus").HealthIndicatorResult<string, import("@nestjs/terminus").HealthIndicatorStatus, Record<string, any>> & ({
        redis: {
            status: "up";
            message?: undefined;
        };
    } | {
        redis: {
            status: "down";
            message: string;
        };
    })) & ({
        prisma: {
            status: "up";
            message?: undefined;
        };
    } | {
        prisma: {
            status: "down";
            message: string;
        };
    })> | undefined, Partial<(import("@nestjs/terminus").HealthIndicatorResult<string, import("@nestjs/terminus").HealthIndicatorStatus, Record<string, any>> & ({
        redis: {
            status: "up";
            message?: undefined;
        };
    } | {
        redis: {
            status: "down";
            message: string;
        };
    })) & ({
        prisma: {
            status: "up";
            message?: undefined;
        };
    } | {
        prisma: {
            status: "down";
            message: string;
        };
    })> | undefined>>;
}
