import { describe, expect, it, vi } from "vite-plus/test";

import { resolveCloudPublicConfig } from "./publicConfig";

vi.mock("expo-constants", () => ({
  default: {
    expoConfig: {
      extra: {},
    },
  },
}));

describe("resolveCloudPublicConfig", () => {
  it("rejects an insecure relay URL", () => {
    expect(
      resolveCloudPublicConfig({
        clerk: { publishableKey: "pk_test_example", jwtTemplate: "t3-relay" },
        relay: { url: "http://relay.example.test" },
      }),
    ).toEqual({
      clerk: {
        publishableKey: "pk_test_example",
        jwtTemplate: "t3-relay",
      },
      relay: {
        url: null,
      },
    });
  });

  it("ignores legacy connection trace credentials while preserving the relay URL", () => {
    const installedConfig = {
      relay: { url: "https://relay.example.test" },
      observability: {
        tracesUrl: "https://telemetry.example.test/v1/traces",
        tracesDataset: "mobile-traces",
        tracesToken: "old-token",
      },
    };
    const config = resolveCloudPublicConfig(installedConfig);
    expect(config.relay.url).toBe("https://relay.example.test");
    expect(config).not.toHaveProperty("observability");
  });
});
