import { dummyJsonClient } from "../services/dummyjson-client";
import type { ContactPayload, ContactResponse } from "../types/contact";

const CONTACT_PATH = "/c/d46d-a885-4d10-afc3";

export function postContact(payload: ContactPayload): Promise<ContactResponse> {
  return dummyJsonClient.post<ContactResponse>(CONTACT_PATH, payload);
}
