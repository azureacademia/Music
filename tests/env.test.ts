import { describe, expect, test } from "bun:test";
import { envSchema } from "../src/env";

const validEnv = {
	TOKEN: "test-token",
	CLIENT_ID: "123456789012345678",
	NODES: [],
};

describe("Environment configuration", () => {
	test("rejects an empty bot token", () => {
		expect(envSchema.safeParse({ ...validEnv, TOKEN: "" }).success).toBe(false);
	});

	test("rejects an empty application ID", () => {
		expect(envSchema.safeParse({ ...validEnv, CLIENT_ID: "" }).success).toBe(false);
	});
});
