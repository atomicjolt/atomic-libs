import "@testing-library/jest-dom";
import { TextDecoder, TextEncoder } from "node:util";
import "./setup.shared";

// Jest's jsdom environment lacks TextEncoder/TextDecoder (browsers and
// Vitest's jsdom have them); apps add them in their Jest setup too.
Object.assign(globalThis, { TextEncoder, TextDecoder });
