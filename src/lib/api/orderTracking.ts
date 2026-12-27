import { apiClient } from "./client";
import type { BeResponse } from "./base";
import type { TrackedOrder, TrackOrderInput } from "@/types/orderTracking";

export const trackOrder = async (payload: TrackOrderInput) => {
  const { data } = await apiClient.post<BeResponse<TrackedOrder>>("/order/track", payload);
  return data;
};
