import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { InputField } from "./InputField";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof InputField>;

export const Default: Story = {
  render: () => {
    const [username, setUsername] = useState("");
    const [age, setAge] = useState<number | "">("");

    return (
      <div className="flex flex-col gap-4 w-80">
        <InputField
          label="Username"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <InputField
          label="Age"
          placeholder="Enter age"
          value={age === "" ? "" : String(age)}
          onChange={(e) => {
            const val = e.target.value;
            if (val === "") {
              setAge("");
              return;
            }
            if (/^\d+$/.test(val)) {
              setAge(Number(val));
            } else {
              alert("Please enter only numbers for age!");
            }
          }}
        />
      </div>
    );
  },
};
