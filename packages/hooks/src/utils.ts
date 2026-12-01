import { UpdateStateAction } from './types.js';

export function resolveValue<T>(prev: T, next: UpdateStateAction<T>): T {
  return typeof next === 'function' ? (next as Function)(prev) : next;
}
