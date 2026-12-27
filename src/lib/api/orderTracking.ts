import { apiClient } from "./client";
import type { TrackedOrder, TrackOrderInput } from "@/types/orderTracking";
import type { BeResponse } from "@/types/api";

export const trackOrder = async (payload: TrackOrderInput) => {
  const { data } = await apiClient.post<BeResponse<TrackedOrder>>("/order/track", payload);
  return data;
};
