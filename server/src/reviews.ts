import { Review, Tour } from './models'

/** Keeps the tour rating/count in sync with the reviews collection. */
export async function syncTourRating(tourSlug: string) {
  const [stats] = await Review.aggregate<{ avg: number; count: number }>([
    { $match: { tourSlug } },
    { $group: { _id: null, avg: { $avg: '$rating' }, count: { $sum: 1 } } },
  ])
  await Tour.updateOne(
    { slug: tourSlug },
    { $set: { rating: stats ? Math.round(stats.avg * 10) / 10 : 5, reviews: stats?.count ?? 0 } },
  )
}
