import { render } from "@testing-library/react";
import { expect, it, describe } from "vitest";
import { Card } from "./Card.component";
import { Text } from "@components/Typography/Text";

describe("Card", () => {
  describe("variant", () => {
    it("adds the variant class", () => {
      const { container } = render(<Card variant="raised" />);
      expect(container.firstChild).toHaveClass("aje-card--raised");
    });

    it("defaults to the default variant", () => {
      const { container } = render(<Card />);
      expect(container.firstChild).toHaveClass("aje-card--default");
    });
  });

  describe("Snapshots", () => {
    it("should match snapshot", () => {
      const res = render(
        <Card>
          <Card.Header>
            <Card.Title>Card Title</Card.Title>
          </Card.Header>
          <Card.Panel>
            <Text $size="3">Here is some content within a panel</Text>
          </Card.Panel>
        </Card>
      );
      expect(res).toMatchSnapshot();
    });
  });
});
