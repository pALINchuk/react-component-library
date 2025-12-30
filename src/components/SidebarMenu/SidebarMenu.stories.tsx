import type { Meta, StoryFn } from "@storybook/react";
import type {MenuItem} from "./SidebarMenu";
import { SidebarMenu } from "./SidebarMenu";
import { useState } from "react";
import styles from "./SidebarMenu.module.css";

const meta: Meta<typeof SidebarMenu> = {
    title: "Components/SidebarMenu",
    component: SidebarMenu,
}

export default meta

const menuData: MenuItem[] = [
    { id: "1", label: "Home", link: "/" },
    {
        id: "2",
        label: "Products",
        children: [
            { id: "2-1", label: "Product 1", link: "/product-1" },
            { id: "2-2", label: "Product 2", link: "/product-2" },
        ],
    },
    { id: "3", label: "About", link: "/about" },
]

const Template: StoryFn<typeof SidebarMenu> = (args) => {
    const [isOpen, setIsOpen] = useState(args.isOpen ?? true);

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={styles.toggleButton}
            >
                Toggle Sidebar
            </button>
            <SidebarMenu
                {...args}
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
            />
        </>
    )
}

export const Open = Template.bind({});
Open.args = {
    items: menuData,
    isOpen: true,
}

export const Closed = Template.bind({});
Closed.args = {
    items: menuData,
    isOpen: false,
}

export const NestedMenu = Template.bind({});
NestedMenu.args = {
    items: [
        {
            id: "1",
            label: "Dashboard",
            link: "/dashboard",
        },
        {
            id: "2",
            label: "Settings",
            children: [
                { id: "2-1", label: "Profile", link: "/profile" },
                {
                    id: "2-2",
                    label: "Billing",
                    children: [
                        { id: "2-2-1", label: "Invoices", link: "/invoices" },
                        { id: "2-2-2", label: "Payment Methods", link: "/payments" },
                    ],
                },
            ],
        },
    ],
    isOpen: true,
}