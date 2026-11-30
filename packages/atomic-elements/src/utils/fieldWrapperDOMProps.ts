import { filterDOMProps } from "@react-aria/utils";

/**
 * DOM props for a composed field's wrapper element: everything
 * `filterDOMProps` passes (data-*, ...) except `id`.
 *
 * Rule: a field's `id` belongs to its control (the input, or SelectField's
 * trigger), not its wrapper. React Aria already puts the caller's `id` on the
 * control, where the label points, so the wrapper must not repeat it.
 */
export function fieldWrapperDOMProps(props: object) {
  const { id: _id, ...rest } = filterDOMProps(props);
  return rest;
}
