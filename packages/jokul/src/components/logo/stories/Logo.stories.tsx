import type { Meta, StoryObj } from "@storybook/nextjs";
import React from "react";
import { Logo as LogoComponent } from "../Logo.js";
import "../styles/_index.scss";

const meta = {
    title: "Komponenter/Logo/Logo",
    component: LogoComponent,
} satisfies Meta<typeof LogoComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Logo: Story = {
    args: {
        isSymbol: false,
    },
    render: ({ ...args }) => (
        <LogoComponent {...args} style={{ height: "100%" }} />
    ),
};
