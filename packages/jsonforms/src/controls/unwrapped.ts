import { AtomicTextControl } from "./text/AtomicTextControl.js";
import { AtomicSuggestControl } from "./text/AtomicSuggestControl.js";
import { AtomicTextCell } from "./text/AtomicTextCell.js";
import { AtomicNumberCell, AtomicNumberControl } from "./number/AtomicNumberControl.js";
import {
  AtomicCheckBoxCell,
  AtomicCheckBoxControl,
  AtomicToggleControl,
} from "./boolean/AtomicBooleanControl.js";
import {
  AtomicComboBoxControl,
  AtomicRadioControl,
  AtomicSelectCell,
  AtomicSelectControl,
} from "./enum/AtomicSelectControl.js";
import { AtomicMultiSelectControl } from "./enum/AtomicMultiSelectControl.js";
import { AtomicArrayControl } from "./array/AtomicArrayControl.js";
import { AtomicObjectArrayControl } from "./array/AtomicObjectArrayControl.js";
import {
  AtomicDateCell,
  AtomicDateControl,
  AtomicDateTimeCell,
  AtomicDateTimeControl,
  AtomicTimeCell,
  AtomicTimeControl,
} from "./date/AtomicDateControls.js";

export const UnwrappedControls = {
  AtomicTextControl,
  AtomicSuggestControl,
  AtomicNumberControl,
  AtomicCheckBoxControl,
  AtomicToggleControl,
  AtomicSelectControl,
  AtomicRadioControl,
  AtomicComboBoxControl,
  AtomicMultiSelectControl,
  AtomicArrayControl,
  AtomicObjectArrayControl,
  AtomicDateControl,
  AtomicTimeControl,
  AtomicDateTimeControl,
};

export const UnwrappedCells = {
  AtomicTextCell,
  AtomicNumberCell,
  AtomicCheckBoxCell,
  AtomicSelectCell,
  AtomicDateCell,
  AtomicTimeCell,
  AtomicDateTimeCell,
};
