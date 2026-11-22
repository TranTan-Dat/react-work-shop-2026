import { endpoints } from "../../../app/config";
import { http } from "../../../lib/http";
import type { CompareResponse } from "../types";

export const getCompare = () => http.get<CompareResponse>(endpoints.compare);
