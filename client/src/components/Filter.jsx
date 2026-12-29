import React from "react";
import { NativeSelect, NativeSelectOption } from "./ui/native-select";

const Filter = ({ categories }) => {
  return (
    <section className=" flex items-center justify-start gap-10">
      <NativeSelect>
        <NativeSelectOption value="">Sort by</NativeSelectOption>
        <NativeSelectOption value="low_to_high">
          Price low to high
        </NativeSelectOption>
        <NativeSelectOption value="high_to_low">
          Price high to low
        </NativeSelectOption>
      </NativeSelect>

      <NativeSelect>
        <NativeSelectOption value="">Brand</NativeSelectOption>
        {categories.map((category) => (
          <NativeSelectOption key={category.id} value={category.slug}>
            {category.name}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </section>
  );
};

export default Filter;
