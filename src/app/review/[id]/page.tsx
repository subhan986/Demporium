import { notFound } from 'next/navigation';
import { Review, Product } from '@/types';
import { getProductsByIds, getReviews } from '../../actions';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, Star } from 'lucide-react';
import RelatedProductsGridClient from './RelatedProductsGridClient';
import VideoPlayer from './VideoPlayer';

// This function runs at build time to generate static paths
export async function generateStaticParams() {
  const reviews = await getReviews();
  return reviews.map((review) => ({
    id: review.id,
  }));
}

interface ReviewPageProps {
  params: {
    id: string;
  };
}

// This function is used to generate metadata for the page
export async function generateMetadata({ params }: { params: { id: string } }) {
  const { id } = params;
  const reviews = await getReviews();
  const review = reviews.find((r: Review) => r.id === id);
  
  if (!review) {
    return {
      title: 'Review Not Found',
    };
  }
  
  return {
    title: `${review.creator?.name || 'User'}'s Review`,
    description: review.overlayText || `A review by ${review.creator?.name || 'a user'}`,
    openGraph: {
      title: `${review.creator?.name || 'User'}'s Review`,
      description: review.overlayText || `A review by ${review.creator?.name || 'a user'}`,
      type: 'website',
    },
  };
}

// Helper function to get review data
async function getReview(id: string): Promise<Review | undefined> {
  const reviews = await getReviews();
  return reviews.find((review) => review.id === id);
}

export default async function ReviewPage({ params }: ReviewPageProps) {
  // Destructure the ID from params
  const { id } = params;
  
  // Get the review data
  const review = await getReview(id);
  
  // If review not found, return 404
  if (!review) {
    notFound();
  }

  // Get related products
  const productIds = review.relatedProducts?.map(p => p.id) || [];
  let relatedProducts: Product[] = [];
  
  if (productIds.length > 0) {
    relatedProducts = await getProductsByIds(productIds);
  }

  // Get other reviews (excluding current one)
  const allReviews = await getReviews();
  const otherReviews = allReviews.filter((r: Review) => r.id !== review.id);

  // Format date
  const reviewDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-2 sm:px-3 py-4">
        {/* Back Button */}
        <Link 
          href="/reviews" 
          className="inline-flex items-center text-gray-600 hover:text-gray-900 text-sm font-medium mb-6"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back to all reviews
        </Link>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Left Column - Video - Compact Reel Format */}
          <div className="lg:basis-[300px] lg:flex-none flex flex-col justify-start items-center lg:items-start">
            <div className="relative w-full max-w-[260px] sm:max-w-[280px] mx-0 lg:mx-0 lg:w-[280px] rounded-xl overflow-hidden bg-black shadow-md">
              <div className="relative pt-[177.78%]">
                <VideoPlayer src={review.videoUrl} poster={review.thumbnail} />
              </div>
            </div>
            {/* Review Text under video */}
            <p className="mt-3 text-xs sm:text-sm text-gray-600 leading-relaxed max-w-[280px]">
              {review.reviewText || 'No review content available.'}
            </p>
          </div>

          {/* Right Column - Review Content */}
          <div className="lg:flex-1">
            <div className="lg:sticky lg:top-4">
              <h1 className="text-2xl font-bold text-gray-900 mb-3">
                {review.overlayText || `${review.creator.name}'s Review`}
              </h1>
              
              <div className="flex items-center text-gray-500 text-sm mb-6">
                <span>{reviewDate}</span>
                <span className="mx-2">•</span>
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star 
                      key={star} 
                      className="w-4 h-4 text-yellow-400 fill-current" 
                    />
                  ))}
                  <span className="ml-1 text-gray-900 font-medium">5.0</span>
                </div>
              </div>

              

              {/* Product Card */}
              {relatedProducts.length > 0 && (
                <RelatedProductsGridClient products={relatedProducts} />
              )}
            </div>
          </div>
        </div>

        {/* More from Creator Section */}
        {otherReviews.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl font-bold text-gray-900 mb-6">More from {review.creator.name}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {otherReviews.map((otherReview) => (
                <Link
                  key={otherReview.id}
                  href={`/review/${otherReview.id}`}
                  className="group block rounded-lg overflow-hidden border border-gray-200 hover:border-gray-300 transition-colors"
                >
                  <div className="aspect-[9/16] bg-gray-100 relative">
                    {otherReview.thumbnail && (
                      <Image
                        src={otherReview.thumbnail}
                        alt={otherReview.overlayText || 'Review thumbnail'}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <div className="text-white">
                        <h3 className="font-medium text-sm line-clamp-2">
                          {otherReview.overlayText || 'View Review'}
                        </h3>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
