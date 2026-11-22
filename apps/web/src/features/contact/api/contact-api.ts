import { endpoints } from "../../../app/config";
import { http } from "../../../lib/http";
import type { ContactValues } from "../schemas/contact.schema";

export function postContact(values: ContactValues) {
  return http.post<unknown, ContactValues>(endpoints.contact, values);
}
