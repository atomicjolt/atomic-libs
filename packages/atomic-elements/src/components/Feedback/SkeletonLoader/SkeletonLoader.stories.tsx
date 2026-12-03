import preview from "#.storybook/preview";
import React from "react";
import { SkeletonLoader } from ".";
import { skeleton } from "@styles/theme/component";

const meta = preview.meta({
  title: "Feedback/Loading/SkeletonLoader",
  component: SkeletonLoader,
  parameters: {
    cssprops: { skeleton },
  },
  argTypes: {
    children: {
      control: false,
      description:
        "SVG shapes (`rect`, `circle`, …) that make up the skeleton. The animated gradient is clipped to them.",
    },
    duration: {
      control: "number",
    },
  },
});

export const List = meta.story({
  render: (args) => (
    <SkeletonLoader {...args}>
      <rect x="50" y="6" rx="4" ry="4" width="343" height="38" />
      <rect x="8" y="6" rx="4" ry="4" width="35" height="38" />
      <rect x="50" y="55" rx="4" ry="4" width="343" height="38" />
      <rect x="8" y="55" rx="4" ry="4" width="35" height="38" />
      <rect x="50" y="104" rx="4" ry="4" width="343" height="38" />
      <rect x="8" y="104" rx="4" ry="4" width="35" height="38" />
    </SkeletonLoader>
  ),
  args: {
    duration: 2,
    width: 400,
    height: 160,
  },
});

export const Profile = meta.story({
  render: (args) => (
    <SkeletonLoader {...args}>
      <circle cx="30" cy="30" r="30" />
      <rect x="80" y="17" rx="4" ry="4" width="300" height="13" />
      <rect x="80" y="40" rx="3" ry="3" width="250" height="10" />
    </SkeletonLoader>
  ),
  args: {
    width: 380,
    height: 70,
  },
});

export const ResponsiveList = meta.story({
  render: (args) => (
    <SkeletonLoader {...args}>
      <rect x="50" y="6" rx="4" ry="4" width="95%" height="38" />
      <rect x="8" y="6" rx="4" ry="4" width="35" height="38" />
      <rect x="50" y="55" rx="4" ry="4" width="95%" height="38" />
      <rect x="8" y="55" rx="4" ry="4" width="35" height="38" />
      <rect x="50" y="104" rx="4" ry="4" width="95%" height="38" />
      <rect x="8" y="104" rx="4" ry="4" width="35" height="38" />
    </SkeletonLoader>
  ),
  args: {
    duration: 2,
    width: "100%",
    height: 160,
  },
});
