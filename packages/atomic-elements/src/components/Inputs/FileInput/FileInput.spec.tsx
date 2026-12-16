import { FileInput } from ".";
import { describeFieldStyleProps } from "../../../test/fieldStyleProps";

describeFieldStyleProps({
  rootClass: "aje-input__file",
  render: (props) => <FileInput label="Label" {...props} />,
});
