import { useMutation, useQuery } from "@tanstack/react-query";
import { orpc } from "../lib/api";

export function usePlaceOrder() {
  return useMutation(orpc.orders.create.mutationOptions());
}

export function useOrder(orderNo: string) {
  return useQuery(
    orpc.orders.get.queryOptions({ input: { orderNo }, enabled: Boolean(orderNo) }),
  );
}

export function useTrackOrder() {
  return useMutation(orpc.orders.track.mutationOptions());
}

export function useFarmOrders(passcode: string) {
  return useQuery(
    orpc.orders.list.queryOptions({
      input: { passcode },
      enabled: Boolean(passcode),
      retry: false,
    }),
  );
}

export function useSetOrderStatus() {
  return useMutation(orpc.orders.setStatus.mutationOptions());
}

export function useSendEnquiry() {
  return useMutation(orpc.enquiries.create.mutationOptions());
}
