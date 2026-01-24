import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const toLocalEgyptianPhone = (phone: string) => {
  if (phone.startsWith("+20")) {
    return "0" + phone.slice(3);
  }
  return phone;
};

