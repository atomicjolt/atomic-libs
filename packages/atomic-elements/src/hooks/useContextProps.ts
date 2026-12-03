// Portions of this file are adapted from useContextProps (src/utils.tsx) in react-aria-components
// (https://github.com/adobe/react-spectrum).
// Copyright 2022 Adobe. All rights reserved.
// Licensed under the Apache License, Version 2.0; see LICENSE-APACHE-2.0 in
// this package. Modified by Atomic Jolt.

import { mergeProps, mergeRefs, useObjectRef } from "@react-aria/utils";
import { useMemo } from "react";
import {
  SlotProps,
  SlottedContextValue,
  useSlottedContext,
} from "./useSlottedContext";

type WithRef<T, R> = T & { ref?: React.Ref<R> };
export type ContextValue<T, R> = SlottedContextValue<WithRef<T, R>>;

/** Consume a value from a context & merge it with the provided props */
export function useContextProps<T extends object, R>(
  context: React.Context<ContextValue<T, R>>,
  props: T,
  ref: React.Ref<R>
): [T, React.RefObject<R | null>] {
  const ctx = useSlottedContext(context, (props as SlotProps).slot) || {};
  const { ref: contextRef, ...contextProps } = ctx as WithRef<T, R>;

  const mergedRef = useObjectRef(
    useMemo(() => mergeRefs(ref, contextRef!), [ref, contextRef])
  );

  const mergedProps = mergeProps(contextProps, props) as T;

  return [mergedProps, mergedRef];
}
