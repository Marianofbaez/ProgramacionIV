import "reflect-metadata";
import { GlobalExceptionFilter } from "../src/core/http/GlobalExceptionFilter";
import { NotFoundError } from "../src/core/errors/NotFoundError";
import { ValidationError } from "../src/core/errors/ValidationError";
import { DomainError } from "../src/core/errors/DomainError";
type ResBody = {
    status?: number;
    body?: unknown;
};
function makeMockHost(resBody: ResBody) {
    const mockRes = {
        status(code: number) {
            resBody.status = code;
            return { json(body: unknown) { resBody.body = body; return body; } } as {
                json(b: unknown): unknown;
            };
        }
    };
    return {
        switchToHttp() {
            return {
                getResponse() { return mockRes; }
            };
        }
    } as unknown as import("@nestjs/common").ArgumentsHost;
}
describe("GlobalExceptionFilter", () => {
    const filter = new GlobalExceptionFilter();
    test("maps NotFoundError -> 404", async () => {
        const ns: ResBody = {};
        await filter.catch(new NotFoundError("Not found", { id: "x" }), makeMockHost(ns));
        expect(ns.status).toBe(404);
        expect((ns.body as Record<string, unknown>)["code"]).toBe("NOT_FOUND");
    });
    test("maps ValidationError -> 422", async () => {
        const vs: ResBody = {};
        await filter.catch(new ValidationError("Invalid", { field: "name" }), makeMockHost(vs));
        expect(vs.status).toBe(422);
        expect((vs.body as Record<string, unknown>)["code"]).toBe("VALIDATION_ERROR");
    });
    test("maps DomainError -> 400", async () => {
        const ds: ResBody = {};
        await filter.catch(new DomainError("Domain", "DOMAIN_ERROR", { foo: "bar" }), makeMockHost(ds));
        expect(ds.status).toBe(400);
        expect((ds.body as Record<string, unknown>)["code"]).toBe("DOMAIN_ERROR");
    });
    test("maps generic Error -> 500", async () => {
        const gs: ResBody = {};
        await filter.catch(new Error("boom"), makeMockHost(gs));
        expect(gs.status).toBe(500);
    });
});
