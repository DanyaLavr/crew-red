import type { Meta, StoryObj } from "@storybook/react";
import Input from "../components/Input/Input";

const meta: Meta<typeof Input> = {
  title: "UI/Input",
  component: Input,
  argTypes: {
    type: {
      control: "select",
      options: ["text", "password", "number"],
    },
    clearible: {
      control: "boolean",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Input>;

export const TextWithClear: Story = {
  args: {
    type: "text",
    clearible: true,
  },
};
export const Text: Story = {
  args: {
    type: "text",
    clearible: false,
  },
};

export const PasswordWithClear: Story = {
  args: {
    type: "password",
    clearible: true,
  },
};

export const Password: Story = {
  args: {
    type: "password",
    clearible: false,
  },
};

export const NumberWithClear: Story = {
  args: {
    type: "number",
    clearible: true,
  },
};
export const Number: Story = {
  args: {
    type: "number",
    clearible: false,
  },
};
