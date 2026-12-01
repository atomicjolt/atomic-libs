import React from "react";
import { ThreeDotLoader } from "../ThreeDotLoader";
import { ErrorBanner } from "../../Banners/DismissableBanner";
import { ErrorStateProps, LoaderPlacement } from "../Loader/Loader.types";
import { LoaderProps } from "../Loader";
import { useLoading } from "../Loading";
import { useTranslations } from "@hooks/useTranslations";

export interface LoadingStatusProps<T> {
  /** Content rendered when not loading and there's no error.
   * Must be a function `(data) => node` when `data` is provided.
   * @default null
   */
  readonly children?: React.ReactNode | ((data: T) => React.ReactNode);

  /**
   * The data to be rendered by the component. When provided and `isLoading` is false,
   * the component will render the `children`. If `data` is null, the `fallback` will
   * be rendered instead.
   */
  readonly data?: T | null;

  /** Fallback if data is null */
  readonly fallback?: React.ReactNode;

  /** Loading status, when true, a loading state will be rendered.
   * When omitted, falls back to the loading state of the nearest `<Loading>` ancestor.
   * @default the ambient `Loading` state, or `false` if there is none
   */
  readonly isLoading?: boolean;

  /** Label announced to screen readers while loading.
   * Only used when `renderLoading` is a component, not an element.
   * @default the ambient `Loading` label, or "Loading" (translated)
   */
  readonly loadingLabel?: string;

  /** Optional message to display beneath the loading animation.
   * Only used when `renderLoading` is a component, not an element.
   * @default null
   */
  readonly loadingMessage?: React.ReactNode;

  /** Placement of the loader
   * @default "center"
   */
  readonly loadingPlacement?: LoaderPlacement;

  /** Direction of the loader and message placement */
  readonly loadingOrientation?: "horizontal" | "vertical";

  /** Customize what is rendered when in a loading state
   * @default ThreeDotLoader
   */
  readonly renderLoading?: React.ReactNode | React.ComponentType<LoaderProps>;

  /** An error. When present, an error state will be rendered
   * @default null
   */
  readonly error?: React.ReactNode;

  /** Customize what is rendered when in an error state
   * @default an `ErrorBanner` containing the `error`
   */
  readonly renderError?: React.ReactNode | React.ComponentType<ErrorStateProps>;
}

const ErrorDefault = (props: ErrorStateProps) => {
  const { error } = props;
  return <ErrorBanner>{error}</ErrorBanner>;
};

/** Renders the state of a loading resource, checked in this order:
 * - When `error` is set, an error state (an `ErrorBanner` by default), even
 *   while loading.
 * - When `isLoading` is true, a loading state (a `ThreeDotLoader` by
 *   default). Without `isLoading`, it follows the nearest `<Loading>`.
 * - Otherwise, the `children`. With `data`, `children` is a function that
 *   receives it, and `fallback` renders while `data` is `null`.
 */
export function LoadingStatus<T>(
  props: LoadingStatusProps<T>
): React.ReactNode | null {
  const {
    renderLoading: Loading = ThreeDotLoader,
    loadingMessage = null,
    loadingPlacement = "center",
    loadingOrientation,
    error = null,
    renderError: ErrorComp = ErrorDefault,
    children = null,
    data,
    fallback,
  } = props;

  const { isLoading = false, loadingLabel } = useLoading(props);
  const t = useTranslations();

  if (error) {
    return typeof ErrorComp === "function" ? (
      <ErrorComp error={error} />
    ) : (
      ErrorComp
    );
  }

  if (isLoading) {
    return typeof Loading === "function" ? (
      <Loading
        isLoading={isLoading}
        aria-label={loadingLabel ?? t("loading")}
        message={loadingMessage}
        placement={loadingPlacement}
        orientation={loadingOrientation}
      />
    ) : (
      Loading
    );
  }

  if (data !== undefined) {
    if (typeof children !== "function") {
      throw new Error(
        "LoadingStatus was provided a data prop but children is not a function."
      );
    }

    if (data === null) {
      return fallback;
    }

    return children(data);
  }

  if (typeof children === "function") {
    throw new Error(
      "LoadingStatus was provided a children function but no data was present."
    );
  }

  return children;
}
