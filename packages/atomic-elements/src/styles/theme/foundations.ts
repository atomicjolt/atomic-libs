/** Non-color primitives: borders, typography, spacing and sizes. */
// prettier-ignore
export const border = {
  "border-width": "1px",
  "border-style": "solid",
  "radius": "5px",
  "border": "{border-width} {border-style} {border-clr}",
  "outline-width": "2px",
  "outline-style": "solid",
  "outline": "{outline-width} {outline-style} {outline-clr}",
};

export const font = {
  "font-family": '"Lato", sans-serif',
  // Weights Lato has (it has no 500, so medium is 400, the weight browsers
  // fell back to anyway). With a font that has 500, set medium to 500.
  "font-weight-light": "300",
  "font-weight-regular": "400",
  "font-weight-medium": "400",
  "font-weight-bold": "700",
};

export const fontSize = {
  "font-size-1": "12px",
  "font-size-2": "14px",
  "font-size-3": "16px",
  "font-size-4": "18px",
  "font-size-5": "20px",
  "font-size-6": "24px",
  "font-size-7": "28px",
  "font-size-8": "35px",
  "font-size-9": "60px",
};

export const letterSpacing = {
  "letter-spacing-1": ".0025em",
  "letter-spacing-2": "0em",
  "letter-spacing-3": "0em",
  "letter-spacing-4": "-.0025em",
  "letter-spacing-5": "-.005em",
  "letter-spacing-6": "-.00625em",
  "letter-spacing-7": "-.0075em",
  "letter-spacing-8": "-.01em",
  "letter-spacing-9": "-.025em",
};

export const lineHeight = {
  "line-height-1": "16px",
  "line-height-2": "20px",
  "line-height-3": "24px",
  "line-height-4": "26px",
  "line-height-5": "28px",
  "line-height-6": "30px",
  "line-height-7": "36px",
  "line-height-8": "40px",
  "line-height-9": "60px",
};

export const spacing = {
  "space-0": "0",
  "space-1": "4px",
  "space-2": "8px",
  "space-3": "12px",
  "space-4": "16px",
  "space-5": "24px",
  "space-6": "32px",
  "space-7": "40px",
  "space-8": "48px",
  "space-9": "64px",
};

export const sizes = {
  "size-sm-x": "100px",
  "size-md-x": "200px",
  "size-lg-x": "300px",
  "size-full-x": "100%",
  "size-sm-y": "40px",
  "size-md-y": "60px",
  "size-lg-y": "80px",
  "size-full-y": "100%",
};

export const iconSizes = {
  "icon-size-sm": "18px",
  "icon-size-md": "24px",
  "icon-size-lg": "36px",
};
