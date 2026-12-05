import React from 'react';
import CustomerReviewsClient from '@/components/CustomerReviewsClient';

export const metadata = {
  title: 'Customer Reviews | Bhavani Machines',
  description:
    'Read Google reviews from customers of Bhavani Machines and share your own experience of our products.',
  alternates: {
    canonical: 'https://bhawanimachines.com/customer-reviews/',
  },
};

export default function CustomerReviewsPage() {
  return <CustomerReviewsClient />;
}
