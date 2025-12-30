import type { Meta, StoryFn } from "@storybook/react";
import { Toast } from "./Toast";
import { useState } from "react";

const meta: Meta<typeof Toast> = {
    title: "Components/Toast",
    component: Toast,
};

export default meta;

const Template: StoryFn<typeof Toast> = (args) => {
    const [visible, setVisible] = useState(true);

    return (
        <>
            {visible && <Toast {...args} onClose={() => setVisible(false)} />}
        </>
    );
};

export const Success = Template.bind({});
Success.args = { type: "success", message: "Operation completed successfully", duration: 3000 };

export const Error = Template.bind({});
Error.args = { type: "error", message: "Something went wrong", duration: 4000 };

export const Info = Template.bind({});
Info.args = { type: "info", message: "Here is some information", duration: 3000 };

export const Warning = Template.bind({});
Warning.args = { type: "warning", message: "Be careful", duration: 3500 };
