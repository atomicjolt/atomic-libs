import { NumberInput } from ".";
import { describeFieldStyleProps } from "../../../test/fieldStyleProps";

describeFieldStyleProps({
  rootClass: "aje-input__number",
  render: (props) => <NumberInput label="Label" {...props} />,
  variants: [["floating", "aje-input--floating"]],
});
