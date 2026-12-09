import { filterDOMProps } from "@react-aria/utils";
import { forwardRef, useMemo } from "react";
import { useProgressBar, AriaProgressBarProps } from "@react-aria/progress";
import { RenderStyleProps, SuggestStrings } from "../../../types";
import { Color } from "@styles/theme";
import { useContextProps } from "@hooks/useContextProps";
import { useRenderProps } from "@hooks/useRenderProps";
import { ProgressCircleContext } from "./ProgressCircle.context";
import {
  ProgressCircleSvg,
  ProgressCircleIndicator,
  ProgressCircleTrack,
  ProgressCircleBackground,
} from "./ProgressCircle.styles";

export interface ProgressCircleProps
  extends RenderStyleProps<never>,
    // No visible label is rendered, so name the circle with aria-label or
    // aria-labelledby instead.
    Omit<AriaProgressBarProps, "label"> {
  /** Whether or not to display a label in the center of the circle representing the value */
  showValueLabel?: boolean;
  /** The width and height of the progress circle
   * @default "60"
   */
  $size?: string;
  /** The width of the track
   * @default "10"
   */
  $trackWidth?: "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10";
  /** The color of the background
   * @default "var(--progress-circle-bg-clr)"
   */
  $bg?: SuggestStrings<Color>;
  /** The color of the track
   * @default "var(--progress-circle-track-clr)"
   */
  $trackColor?: SuggestStrings<Color>;
  /** The color indicating the amount of progress
   * @default "var(--progress-circle-indicator-clr)"
   */
  $indicatorColor?: SuggestStrings<Color>;
  /** The linecap of the progress indicator */
  $linecap?: "round" | "butt";
  /** Hides the circle from assistive technology, for a purely decorative
   * circle such as a spinner inside a button that's already labelled. It
   * then needs no `aria-label`, and has no progress bar role or values.
   */
  "aria-hidden"?: boolean;
}

export const ProgressCircle = forwardRef<HTMLElement, ProgressCircleProps>(
  function ProgressCircle(props, ref) {
    [props, ref] = useContextProps(ProgressCircleContext, props, ref);
    const {
      value = 0,
      $size = "60",
      $trackWidth = "10",
      $indicatorColor = "var(--progress-circle-indicator-clr)",
      $trackColor = "var(--progress-circle-track-clr)",
      $bg = "var(--progress-circle-bg-clr)",
      $linecap,
      className,
      style,
      isIndeterminate,
      minValue = 0,
      maxValue = 100,
      showValueLabel,
      "aria-hidden": ariaHidden,
      ...rest
    } = props;

    // Strip any label from untyped callers: useProgressBar would point
    // aria-labelledby at a label element this component never renders.
    const { progressBarProps } = useProgressBar({
      ...props,
      label: undefined,
      // A hidden circle needs no name. useProgressBar warns when it has
      // none, so give it a placeholder; its props aren't used below.
      ...(ariaHidden && { "aria-label": "progress" }),
    });

    const radius = 16;

    const [filledValue, unFilledValue] = useMemo(() => {
      const percentage = ((value - minValue) / (maxValue - minValue)) * 100;

      if (percentage > 100) {
        return [100, 0];
      }
      if (percentage < 0) {
        return [0, 100];
      }

      return [percentage, 100 - percentage];
    }, [value, minValue, maxValue]);

    const renderProps = useRenderProps({
      componentClassName: "aje-progresscircle",
      className,
      style,
      selectors: {
        "data-indeterminate": isIndeterminate,
      },
    });

    return (
      <ProgressCircleSvg
        width={$size}
        height={$size}
        viewBox="0 0 44 44"
        {...(ariaHidden ? { "aria-hidden": true } : progressBarProps)}
        {...renderProps}
        // The rest are react-aria progress props, already handled by
        // useProgressBar; only pass on valid DOM props (id, data-*).
        {...filterDOMProps(rest)}
      >
        <ProgressCircleBackground cx="22" cy="22" r={radius} $fill={$bg} />
        <ProgressCircleTrack
          cx="22"
          cy="22"
          r={radius}
          $stroke={$trackColor}
          strokeWidth={$trackWidth}
        />
        <ProgressCircleIndicator
          cx="22"
          cy="22"
          r={radius}
          $stroke={$indicatorColor}
          strokeWidth={$trackWidth}
          strokeDasharray={`${filledValue} ${unFilledValue}`}
          strokeDashoffset="25"
          strokeLinecap={$linecap}
        />
        {showValueLabel && (
          <text
            x="22"
            y="22"
            textAnchor="middle"
            dominantBaseline="middle"
            fill={$indicatorColor}
            fontSize="10"
          >
            {progressBarProps["aria-valuetext"]}
          </text>
        )}
      </ProgressCircleSvg>
    );
  }
);

ProgressCircle.displayName = "ProgressCircle";
