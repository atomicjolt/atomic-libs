import { Meta, StoryObj } from "@storybook/react-vite";
import { loader } from "@styles/theme/component";
import { SpinnerLoader } from "../SpinnerLoader";
import { LoadingStatus } from ".";
import { Text } from "@components/Typography/Text";
import { LoadingArgTypes } from "@sb/helpers";

const meta: Meta<typeof LoadingStatus> = {
  title: "Feedback/LoadingStatus",
  component: LoadingStatus,
  parameters: {
    cssprops: { loader },
    layout: "centered",
  },
  argTypes: {
    ...LoadingArgTypes,
    loadingMessage: {
      type: "string",
    },
    error: {
      type: "string",
    },
    children: {
      control: false,
    },
    renderLoading: {
      control: false,
    },
    renderError: {
      control: false,
    },
  },
};

export default meta;

type Story = StoryObj<typeof LoadingStatus>;

/** While `isLoading` is true, a loader shows instead of the children, with
 * `loadingMessage` beneath it. Turn off `isLoading` to see the children. */
export const Primary: Story = {
  args: {
    isLoading: true,
    loadingMessage: "Loading...",
    children: <Text $size="4">This is the content</Text>,
  },
};

/** When `error` is set, an `ErrorBanner` containing it shows instead of the
 * children. `error` is checked first, so it shows even while `isLoading`. */
export const Error: Story = {
  args: {
    error: "An error occurred",
    children: <Text $size="4">This is the content</Text>,
  },
};

/** To render something that depends on loaded data, pass the data as `data`
 * and `children` as a function. The function receives the data, and is only
 * called once loading has finished, so it never sees missing data. */
export const WithData: Story = {
  args: {
    children: (data: any) => <Text $size="4">{data}</Text>,
    data: "This is the data!",
  },
  parameters: {
    docs: {
      source: {
        code: `
<LoadingStatus data="This is the data!">
  {(data) => <Text $size="4">{data}</Text>}
</LoadingStatus>
`,
      },
    },
  },
};

/** When `data` is `null`, `fallback` renders instead of the children, for
 * example when a request finished but found nothing. */
export const NoDataFallback: Story = {
  args: {
    data: null,
    children: (data: any) => <Text $size="4">{data}</Text>,
    fallback: (
      <Text $size="4" $color="error-clr">
        No data available
      </Text>
    ),
  },
  parameters: {
    docs: {
      source: {
        code: `
<LoadingStatus
  data={null}
  fallback={
    <Text $size="4" $color="error-clr">
      No data available
    </Text>
  }
>
  {(data) => <Text $size="4">{data}</Text>}
</LoadingStatus>
`,
      },
    },
  },
};

/** `renderLoading` replaces the loader. An element, like this one, renders as
 * is. A component receives the loading props (`aria-label`, `message`,
 * `placement`, `orientation`), so `loadingMessage` and `loadingLabel` only
 * apply to a component. */
export const CustomizeLoadingState: Story = {
  args: {
    isLoading: true,
    children: <Text $size="4">This is the content</Text>,
    renderLoading: <SpinnerLoader aria-label="Loading" />,
  },
};

/** `renderError` replaces the error banner. An element, like this one, renders
 * as is. A component receives `{ error }`. */
export const CustomizeErrorState: Story = {
  args: {
    error: "An error occurred",
    children: <Text $size="4">This is the content</Text>,
    renderError: (
      <Text $size="4" $color="error-clr" $weight="bold">
        Error!
      </Text>
    ),
  },
};
