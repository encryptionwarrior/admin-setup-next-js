import { TCommonSchema } from "@/types/common/common-schema";
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/api/axiosInstance/axiosInstance";
import { endpoints } from "@/api/endpoints/endpoints";
import {  TBookingModel } from "./schema";
import axiosInstance2 from "@/api/axiosInstance/axiosInstance2";


export const useGetAllBookigsList = (payload: TCommonSchema["BaseApiPaginationPayload"]) => {
    return useQuery<TBookingModel["getAllBooksSuccessResponse"], Error>({
        queryKey: ["BookingsAll", JSON.stringify(payload)],
        queryFn: async () => {
            const res = await axiosInstance2.get<TBookingModel["getAllBooksSuccessResponse"]>(
                `${endpoints.bookings.all}?page=${payload?.page}&limit=${payload?.limit}`
              );
        
              return res?.data;
        }
    })
}

export const useGetBookingDetails = (id: string) => {
    return useQuery<TBookingModel["getBookingDetailsSuccessResponse"], Error>({
        queryKey: ["BookingDetails", id],
        queryFn: async () => {
            const res = await axiosInstance2.get<TBookingModel["getBookingDetailsSuccessResponse"]>(
                `${endpoints.bookings.details.replace(":id", id)}`
              );
        
              return res?.data;
        },
        enabled: !!id, // Only run the query if id is available
    })
}


export const useGetBookingServicetimeline = (id: string) => {
    return useQuery<TBookingModel["getBookingDetailsSuccessResponse"], Error>({
        queryKey: ["BookingServicetimeline", id],
        queryFn: async () => {
            const res = await axiosInstance2.get<TBookingModel["getBookingDetailsSuccessResponse"]>(
                `${endpoints.bookings.serviceTimeline.replace(":id", id)}`
              );
              return res?.data;
        },
        enabled: !!id, // Only run the query if id is available
    })
}