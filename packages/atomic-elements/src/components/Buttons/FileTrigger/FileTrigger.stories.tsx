import preview from "#.storybook/preview";
import { fn } from "storybook/test";
import { FileTrigger } from ".";
import { Button } from "../Button";
import { DropZone } from "@components/DragAndDrop/DropZone";

const meta = preview.meta({
  title: "Actions/FileTrigger",
  component: FileTrigger,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    children: {
      control: false,
    },
  },
});

export const Primary = meta.story({
  args: {
    onSelect: fn(),
    children: <Button>Upload File</Button>,
  },
});

export const AllowMultipleFiles = meta.story({
  args: {
    ...Primary.input.args,
    allowsMultiple: true,
  },
});

export const WithDragAndDrop = meta.story({
  render: (args) => {
    // Dropped and selected files go through the same handler.
    const handleFiles = (files: File[]) => {
      // Upload or store the files
    };

    return (
      <DropZone
        onDrop={async (e) => {
          const files = await Promise.all(
            e.items.flatMap((item) =>
              item.kind === "file" ? [item.getFile()] : []
            )
          );
          handleFiles(files);
        }}
      >
        {({ isDropTarget }) => (
          <div
            style={{
              padding: "var(--space-6)",
              border: "2px dashed var(--border-clr-strong)",
              borderRadius: "var(--radius)",
              backgroundColor: isDropTarget
                ? "var(--background-clr-subtle)"
                : "transparent",
            }}
          >
            <FileTrigger
              {...args}
              onSelect={(files) => {
                args.onSelect?.(files);
                handleFiles(Array.from(files ?? []));
              }}
            />
          </div>
        )}
      </DropZone>
    );
  },
  args: {
    ...Primary.input.args,
    children: <Button>Choose or drop files</Button>,
  },
});

export const AcceptedFileTypes = meta.story({
  args: {
    ...Primary.input.args,
    acceptedFileTypes: ["image/png", "image/jpeg"],
    children: <Button>Upload Image</Button>,
  },
});

export const Directories = meta.story({
  args: {
    ...Primary.input.args,
    accept: "directories",
    children: <Button>Upload Folder</Button>,
  },
});
