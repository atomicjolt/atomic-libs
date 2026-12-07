import { GroupWrapper } from "./Group.styles";
import { FlexProps } from "../Flex";
import { useRenderProps } from "@hooks";

export interface GroupProps extends FlexProps {
  /**
   * Visually joins the children into one control: removes the gap between
   * them and the borders and corner radii where they meet.
   */
  isMerged?: boolean;
}

/**
 * Lays its children out in a row (it takes `Flex` props) and gives them
 * `role="group"`, so give it an `aria-label` when the group needs a name.
 * With `isMerged`, it joins them into one control, such as an input with a
 * button attached.
 *
 * Inside a field, `Group` is how you attach a button to an input; see the
 * [Fields introduction](?path=/docs/elements-guides-fields-introduction--overview#inputs-with-buttons).
 */
export function Group(props: GroupProps) {
  const {
    children,
    isMerged,
    className,
    id,
    style,
    $direction = "row",
    ...rest
  } = props;

  const renderProps = useRenderProps({
    componentClassName: "aje-group",
    className,
    children,
    style,
    selectors: {
      "data-merged": isMerged,
    },
  });

  return (
    <GroupWrapper
      role="group"
      id={id}
      data-direction={$direction}
      $direction={$direction}
      {...renderProps}
      {...rest}
    >
      {renderProps.children}
    </GroupWrapper>
  );
}
