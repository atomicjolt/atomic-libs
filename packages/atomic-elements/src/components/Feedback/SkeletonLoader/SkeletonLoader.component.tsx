import React, { useId, useMemo } from "react";
import classNames, { Argument } from "classnames";
import { useLocale } from "@react-aria/i18n";
import {
  GradientEndPoint,
  GradientMidPoint,
  Svg,
} from "./SkeletonLoader.styles";

// Based on https://github.com/danilowoz/react-content-loader

export interface SkeletonLoaderProps
  extends Omit<React.SVGAttributes<SVGElement>, "className"> {
  /** Class names for the svg element. */
  className?: Argument | Argument[];
  /** Whether or not to animate the skeleton
   * @default true
   */
  isAnimated?: boolean;
  /** Width of the animated gradient with respect to the viewBox width
   * @default 2
   */
  gradientRatio?: number;
  /** Length in seconds that the animation should take
   * @default 1.2
   */
  duration?: number;
  /** The accessible name of the skeleton (an SVG `<title>`), such as
   * "Loading results". Without it, screen readers get no name for it.
   * @default ""
   */
  title?: string;
  /** Width of the SVG, such as `300` or `"100%"`. The children's shapes are
   * drawn in `viewBox` units. */
  width?: number | string;
  /** Height of the SVG, such as `120` or `"100%"`. */
  height?: number | string;
  /** The SVG `viewBox` the children's shapes are positioned in, such as
   * `"0 0 300 120"`. */
  viewBox?: string;
}

/**
 * Renders a skeleton loader component. This component is used to show a loading state for a component.
 *
 * You provide svg elements as children to the component and it will animate a gradient over the top of them.
 */
export function SkeletonLoader(props: SkeletonLoaderProps) {
  const {
    children,
    isAnimated = true,
    gradientRatio = 2,
    duration = 1.2,
    title = "",
    viewBox,
    width,
    height,
    className,
    ...rest
  } = props;

  const { direction } = useLocale();

  // get the baseURL from the document
  const baseUrl = useMemo(() => {
    const base = document.querySelector("base");
    if (base) {
      return base.href;
    }

    return "";
  }, []);

  const fixedId = useId();
  const idClip = `${fixedId}-diff`;
  const idGradient = `${fixedId}-animated-diff`;
  const idAria = `${fixedId}-aria`;

  const durationSeconds = `${duration}s`;

  const from = `${gradientRatio * -1} 0`;
  const to = `${gradientRatio} 0`;

  return (
    <Svg
      aria-labelledby={idAria}
      role="img"
      $rtl={direction === "rtl"}
      viewBox={viewBox}
      width={width}
      height={height}
      className={classNames("aje-skeleton-loader", className)}
      {...rest}
    >
      {title && <title id={idAria}>{title}</title>}
      <rect
        role="presentation"
        x="0"
        y="0"
        width="100%"
        height="100%"
        clipPath={`url(${baseUrl}#${idClip})`}
        style={{ fill: `url(${baseUrl}#${idGradient})` }}
      />

      <defs>
        <clipPath id={idClip}>{children}</clipPath>

        <linearGradient
          id={idGradient}
          gradientTransform={`translate(${from})`}
        >
          <GradientEndPoint offset="0%" />
          <GradientMidPoint offset="50%" />
          <GradientEndPoint offset="100%" />
          {isAnimated && (
            <animateTransform
              attributeName="gradientTransform"
              type="translate"
              values={`${from}; 0 0; ${to}`}
              dur={durationSeconds}
              repeatCount="indefinite"
            />
          )}
        </linearGradient>
      </defs>
    </Svg>
  );
}
