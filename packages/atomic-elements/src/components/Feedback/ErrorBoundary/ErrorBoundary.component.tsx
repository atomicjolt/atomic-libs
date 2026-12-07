import { Component, ErrorInfo, ReactNode } from "react";

export interface ErrorBoundaryProps {
  /** Content to render. If it throws while rendering, `fallback` is shown instead. */
  children: ReactNode;
  /** Fallback UI to display when an error is caught. Can be a ReactNode or a function that receives the error and a reset function. */
  fallback: ReactNode | ((error: Error, reset: () => void) => ReactNode);
  /** Callback invoked when an error is caught. */
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  /** Callback invoked when the error boundary is reset. */
  onReset?: () => void;
  /** An array of values that, when changed, will reset the error boundary. */
  resetKeys?: Array<any>;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * Catches errors thrown while rendering its children and shows a `fallback`
 * instead, so one broken widget doesn't blank the whole page. Wrap independent
 * regions of a page (a sidebar, a grade table, a chart) in their own boundary,
 * rather than relying on one at the root.
 *
 * To render the children again, change a value in `resetKeys` (include any
 * state that could affect whether the error occurs), or call the `reset`
 * function a function `fallback` receives. Fix the cause first: `reset`
 * re-renders the same children, so the error happens again if nothing changed.
 *
 * Report errors with `onError`:
 *
 * ```tsx
 * <ErrorBoundary
 *   onError={(error, errorInfo) => errorReporting.captureException(error, { extra: errorInfo })}
 *   fallback={(error, reset) => (
 *     <ErrorBanner>
 *       Something went wrong. <Button onPress={reset}>Try again</Button>
 *     </ErrorBanner>
 *   )}
 * >
 *   <GradeTable />
 * </ErrorBoundary>
 * ```
 *
 * Like any React error boundary, it doesn't catch:
 * - errors in the boundary itself or in its `fallback`;
 * - errors in event handlers: use `try`/`catch` there;
 * - errors in async code (promises, timers): handle the rejection where it
 *   happens, or store the error in state and throw it during render to hand it
 *   to the boundary.
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.props.onError?.(error, errorInfo);
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    const { resetKeys } = this.props;
    const prevResetKeys = prevProps.resetKeys;

    if (this.state.hasError && prevResetKeys !== resetKeys) {
      if (resetKeys && prevResetKeys) {
        const hasResetKeyChanged = resetKeys.some(
          (key, idx) => prevResetKeys[idx] !== key
        );
        if (hasResetKeyChanged) {
          this.reset();
        }
      } else if (resetKeys !== prevResetKeys) {
        this.reset();
      }
    }
  }

  reset = () => {
    this.props.onReset?.();

    this.setState({
      hasError: false,
      error: null,
    });
  };

  render() {
    if (this.state.hasError && this.state.error) {
      const { fallback } = this.props;

      if (typeof fallback === "function") {
        return fallback(this.state.error, this.reset);
      }

      return fallback;
    }

    return this.props.children;
  }
}
