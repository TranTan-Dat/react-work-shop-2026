import { useMutation } from "@tanstack/react-query";
import { postContact } from "../api/contact-api";
import type { ContactValues } from "../schemas/contact.schema";

export function useContact() {
  return useMutation({ mutationFn: (values: ContactValues) => postContact(values) });
}
