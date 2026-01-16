import type { Meta, StoryObj } from "@storybook/react";
import SideMenu from "../components/SideMenu/SideMenu";
import { useState } from "react";

const initialState = [
  { label: "Home" },
  { label: "About" },
  {
    label: "Services",
    submenu: [{ label: "Web Development" }, { label: "App Development" }],
  },
  { label: "Contact" },
];

const meta: Meta<typeof SideMenu> = {
  title: "UI/SideMenu",
  component: SideMenu,
  argTypes: {
    items: {
      control: "object",
    },
    isOpen: {
      control: "boolean",
    },
    handleClose: { action: "closed" },
  },
};

export default meta;

export const Default = () => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open Menu</button>
      <SideMenu
        items={initialState}
        isOpen={isOpen}
        handleClose={() => setIsOpen(false)}
      />
    </>
  );
};
