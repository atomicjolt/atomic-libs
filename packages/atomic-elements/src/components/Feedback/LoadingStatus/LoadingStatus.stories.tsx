import { useState } from "react";
import { Meta, StoryObj } from "@storybook/react-vite";
import { loader } from "@styles/theme/component";
import { SpinnerLoader } from "../SpinnerLoader";
import { LoadingStatus } from ".";
import { Loading } from "../Loading";
import { Button } from "../../Buttons/Button";
import { Flex } from "@components/Layout/Flex";
import { Text } from "@components/Typography/Text";
import { LoadingArgTypes } from "@sb/helpers";

const meta: Meta<typeof LoadingStatus> = {
  title: "Feedback/Loading/LoadingStatus",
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

/** Without `isLoading`, a `LoadingStatus` follows the nearest `<Loading>`, so
 * one provider can drive several sections. A `LoadingStatus` with its own
 * `isLoading` ignores the provider. */
export const InsideLoading: Story = {
  render: function InsideLoadingStory() {
    const [isLoading, setIsLoading] = useState(true);
    return (
      <Flex $direction="column" $align="center" $gap="4">
        <Button onPress={() => setIsLoading(!isLoading)}>
          {isLoading ? "Finish loading" : "Start loading"}
        </Button>
        <Loading isLoading={isLoading}>
          <Flex $gap="6">
            <LoadingStatus>
              <Text $size="4">Profile</Text>
            </LoadingStatus>
            <LoadingStatus>
              <Text $size="4">Settings</Text>
            </LoadingStatus>
          </Flex>
        </Loading>
      </Flex>
    );
  },
  parameters: {
    docs: {
      source: {
        language: "jsx",
        code: `
<Loading isLoading={isLoading}>
  <LoadingStatus>
    <Text $size="4">Profile</Text>
  </LoadingStatus>
  <LoadingStatus>
    <Text $size="4">Settings</Text>
  </LoadingStatus>
</Loading>
`,
      },
    },
  },
};

/** `loadingPlacement="inline"` keeps the loader in the flow of the content,
 * and `loadingOrientation="horizontal"` puts the message beside it: for a
 * small status next to other content rather than a centered block. */
export const InlineLoading: Story = {
  args: {
    isLoading: true,
    loadingPlacement: "inline",
    loadingOrientation: "horizontal",
    loadingMessage: "Saving...",
    children: <Text $size="4">Saved</Text>,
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

/** Pass a component to `renderLoading`, like `SpinnerLoader` here, and it
 * receives the loading props, so `loadingMessage` and the placement props
 * still apply. */
export const CustomLoaderComponent: Story = {
  args: {
    isLoading: true,
    loadingMessage: "Fetching results...",
    renderLoading: SpinnerLoader,
    children: <Text $size="4">This is the content</Text>,
  },
  parameters: {
    docs: {
      source: {
        language: "jsx",
        code: `
<LoadingStatus isLoading renderLoading={SpinnerLoader} loadingMessage="Fetching results...">
  <Text $size="4">This is the content</Text>
</LoadingStatus>
`,
      },
    },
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
