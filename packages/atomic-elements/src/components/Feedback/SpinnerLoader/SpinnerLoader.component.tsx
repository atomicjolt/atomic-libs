import { Loader, LoaderProps } from "../Loader";
import { Spinner } from "@components/Animations/Spinner";

export interface SpinnerLoaderProps extends Omit<LoaderProps, "children"> {}

/** SpinnerLoader component
 *
 * Give it an `aria-label` (or `aria-labelledby`) to have screen readers
 * announce it. Without one it's decorative and hidden from them, for example
 * in a button whose own label already says it's loading.
 */
export function SpinnerLoader(props: SpinnerLoaderProps) {
  const { className } = props;
  const isLabelled = Boolean(props["aria-label"] || props["aria-labelledby"]);

  return (
    <Loader {...props} className={["aje-loader--spinner", className]}>
      <Spinner
        $size="2em"
        aria-label={props["aria-label"]}
        aria-describedby={props["aria-describedby"]}
        aria-details={props["aria-details"]}
        aria-labelledby={props["aria-labelledby"]}
        aria-hidden={!isLabelled}
      />
    </Loader>
  );
}
