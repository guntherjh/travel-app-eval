import type { ComponentProps } from "react";
import { ActionButton } from "./action-button";

export function PrimaryAction(props: ComponentProps<typeof ActionButton>) {
  return <ActionButton {...props} />;
}
