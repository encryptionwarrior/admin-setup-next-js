'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { useGetBookingDetails, useGetBookingServicetimeline } from '@/api/hooks/blogs/hook';
import PageContainer from '@/components/layout/page-container';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';

const BookingDetailsPage = () => {
  const params = useParams();
  const id = params?.id as string;
  const { data, isLoading } = useGetBookingDetails(id);
  const { data: serviceTimelineData, isLoading: isServiceTimeLoading } = useGetBookingServicetimeline(id);

  const booking = data?.data;

  console.log("check data ++++", serviceTimelineData);

  return (
    <PageContainer scrollable>
      <div className='flex flex-col gap-6'>
        {/* Header */}
        <div>
          <h2 className='text-foreground text-3xl font-semibold tracking-tight'>
            Booking Details
          </h2>
          <p className='text-muted-foreground mt-1 text-sm'>
            View the complete details of your booking below.
          </p>
        </div>

        {/* Content */}
        {isLoading ? (
          <div className='space-y-4'>
            <Skeleton className='h-6 w-1/3' />
            <Skeleton className='h-4 w-full' />
            <Skeleton className='h-4 w-5/6' />
            <Skeleton className='h-4 w-3/4' />
          </div>
        ) : booking ? (
          <div className='grid gap-2 md:grid-cols-3'>
            {/* Booking Info */}
            <div>
            <Card className='border-border/40 border shadow-sm'>
              <CardHeader>
                <CardTitle className='text-lg font-medium'>
                  Booking Information
                </CardTitle>
              </CardHeader>
              <CardContent className='space-y-2 text-sm'>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Booking ID</span>
                  <span className='font-medium'>{booking._id}</span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Status</span>
                  <span
                    className={`font-medium ${
                      booking.status === 'completed'
                        ? 'text-green-600'
                        : booking.status === 'pending'
                          ? 'text-yellow-600'
                          : 'text-red-600'
                    }`}
                  >
                    {booking.status}
                  </span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Address</span>
                  <span className='max-w-[60%] text-right font-medium'>
                    {booking.address}
                  </span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Service Date</span>
                  <span className='font-medium'>
                    {booking.serviceDate} {booking.serviceTime}
                  </span>
                </div>
              </CardContent>
            </Card>
            </div>

            {/* Customer Info */}
            <Card className='border-border/40 border shadow-sm'>
              <CardHeader>
                <CardTitle className='text-lg font-medium'>
                  Customer Information
                </CardTitle>
              </CardHeader>
              <CardContent className='space-y-2 text-sm'>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Full Name</span>
                  <span className='font-medium'>
                    {booking.userInfo?.first_name} {booking.userInfo?.last_name}
                  </span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Phone</span>
                  <span className='font-medium'>
                    {booking.userInfo?.phone_number}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Mechanic Info */}
            <Card className='border-border/40 border shadow-sm'>
              <CardHeader>
                <CardTitle className='text-lg font-medium'>
                  Mechanic Information
                </CardTitle>
              </CardHeader>
              <CardContent className='space-y-2 text-sm'>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Full Name</span>
                  <span className='font-medium'>
                    {booking.mechanicInfo?.first_name}{' '}
                    {booking.mechanicInfo?.last_name}
                  </span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Experience</span>
                  <span className='font-medium'>
                    {booking.mechanicInfo?.experience} Years
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card className='border-border/40 border shadow-sm'>
            <CardContent className='text-muted-foreground py-8 text-center'>
              No booking details found.
            </CardContent>
          </Card>
        )}
      </div>
    </PageContainer>
  );
};

export default BookingDetailsPage;
