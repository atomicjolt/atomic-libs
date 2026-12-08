import { setDisplayName } from "@utils/displayName";
import { forwardRef } from "react";
import classNames from "classnames";
import { RenderBaseProps } from "../../../types";
import { useContextProps } from "@hooks/useContextProps";
import { useRenderProps } from "@hooks/useRenderProps";
import { LayoutProps } from "@styles/layout";
import { FlexStyleProps } from "@styles/flex";
import { IconButton, IconButtonProps } from "@components/Buttons/IconButton";
import { useTranslations } from "@hooks/useTranslations";
import { Flex, FlexProps } from "@components/Layout/Flex";
import { Heading, HeadingProps } from "@components/Typography/Heading";
import { NavbarContext } from "./Navbar.context";
import { NavbarWrapper } from "./Navbar.styles";

export interface NavbarProps
  extends RenderBaseProps<never>,
    LayoutProps,
    FlexStyleProps {}

const NavbarRoot = forwardRef<HTMLDivElement, NavbarProps>(function Navbar(
  props,
  ref
) {
  [props, ref] = useContextProps(NavbarContext, props, ref);

  const { className, style, children, ...rest } = props;

  const renderProps = useRenderProps({
    componentClassName: "aje-navbar",
    className,
    style,
    children,
  });

  return (
    <NavbarWrapper ref={ref} $gap="1" {...renderProps} {...rest}>
      {renderProps.children}
    </NavbarWrapper>
  );
});

setDisplayName(NavbarRoot, "Navbar");

/**
 * A horizontal bar for page-level navigation. Lay it out with
 * `Navbar.Section`s, and use `Navbar.BackButton`, `Navbar.Title` and
 * `Navbar.Subtitle` inside them.
 *
 * `Navbar.BackButton` is an `IconButton` with an `arrow_back` icon and the
 * label "Back". It doesn't navigate by itself: pass `onPress` (or `href`) to
 * go back, and `aria-label` to translate or reword its label.
 */
export const Navbar = NavbarRoot as typeof NavbarRoot & {
  BackButton: typeof NavbarBackButton;
  Section: typeof NavbarSection;
  Title: typeof NavbarTitle;
  Subtitle: typeof NavbarSubtitle;
};

interface NavbarBackButtonProps extends Omit<IconButtonProps, "icon"> {
  /** @default "arrow_back" */
  icon?: IconButtonProps["icon"];
}

const NavbarBackButton = forwardRef<HTMLButtonElement, NavbarBackButtonProps>(
  function NavbarBackButton(props, ref) {
    const t = useTranslations();
    const {
      "aria-label": ariaLabel = t("back"),
      icon = "arrow_back",
      className,
      ...rest
    } = props;

    return (
      <IconButton
        className={classNames("aje-navbar__back", className)}
        ref={ref}
        icon={icon}
        aria-label={ariaLabel}
        {...rest}
      />
    );
  }
);

setDisplayName(NavbarBackButton, "Navbar.BackButton");
Navbar.BackButton = NavbarBackButton;

interface NavbarSectionProps extends FlexProps {
  /**
   * Aligns the section's content: `left` to the start, `right` to the end,
   * `center` to the center.
   * @default "left"
   */
  side?: "left" | "right" | "center";
}

const NavbarSection = forwardRef<HTMLDivElement, NavbarSectionProps>(
  function NavbarSection(props, ref) {
    const { children, side = "left", className, ...rest } = props;

    return (
      <Flex
        ref={ref}
        className={classNames("aje-navbar__section", className)}
        $align="center"
        $justify={
          side === "left" ? "start" : side === "right" ? "end" : "center"
        }
        $flexGrow="1"
        $gap="2"
        $wrap="wrap"
        {...rest}
      >
        {children}
      </Flex>
    );
  }
);

setDisplayName(NavbarSection, "Navbar.Section");
Navbar.Section = NavbarSection;

interface NavbarTitleProps extends HeadingProps {}

const NavbarTitle = forwardRef<HTMLHeadingElement, NavbarTitleProps>(
  function NavbarTitle(props, ref) {
    const { className, as = "h1", $weight = "regular", ...rest } = props;

    return (
      <Heading
        ref={ref}
        className={classNames("aje-navbar__title", className)}
        as={as}
        $weight={$weight}
        {...rest}
      />
    );
  }
);

setDisplayName(NavbarTitle, "Navbar.Title");
Navbar.Title = NavbarTitle;

interface NavbarSubtitleProps extends HeadingProps {}

const NavbarSubtitle = forwardRef<HTMLHeadingElement, NavbarSubtitleProps>(
  function NavbarSubtitle(props, ref) {
    const {
      className,
      as = "h2",
      $weight = "light",
      $color = "text-clr-secondary",
      $size = "2",
      ...rest
    } = props;

    return (
      <Heading
        ref={ref}
        className={classNames("aje-navbar__subtitle", className)}
        as={as}
        $weight={$weight}
        $color={$color}
        $size={$size}
        {...rest}
      />
    );
  }
);

setDisplayName(NavbarSubtitle, "Navbar.Subtitle");
Navbar.Subtitle = NavbarSubtitle;
