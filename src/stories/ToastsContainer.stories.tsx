import { ComponentStory, ComponentMeta } from "@storybook/react";
import ToastsContainer from "../components/Toast/Toast";

const root = document.createElement("div");
root.id = "toasts-root";
document.body.appendChild(root);

export default {
  title: "Ui/ToastsContainer",
  component: ToastsContainer,
} as ComponentMeta<typeof ToastsContainer>;

const Template: ComponentStory<typeof ToastsContainer> = () => (
  <ToastsContainer />
);

export const MultipleToasts = Template.bind({});
MultipleToasts.args = {};
