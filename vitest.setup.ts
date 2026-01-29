import "@testing-library/jest-dom";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

afterEach(() => {
  cleanup();
});

vi.stubEnv("VITE_X_API_KEY", "test-api-key");
vi.stubEnv("VITE_API_BASE_URL", "https://api.test.com");
vi.stubEnv("VITE_WS_BASE_URL", "wss://ws.test.com");
