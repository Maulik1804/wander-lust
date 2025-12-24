const Listing = require("../models/listing.js");
const Review = require("../models/review.js");  // Make sure the variable name matches usage

// Create a review
module.exports.createReview = async (req, res) => {
  let listing = await Listing.findById(req.params.id);
  let newReview = new Review(req.body.review);

  listing.reviews.push(newReview);

  await newReview.save();
  await listing.save();

  req.flash("success", "New Review added!");
  res.redirect(`/listings/${listing._id}`);
};

// Delete a review
module.exports.destroyReview = async (req, res) => {
  let { id, reviewId } = req.params;

  // Remove the review reference from the listing
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  // Delete the actual review
  await Review.findByIdAndDelete(reviewId);

  req.flash("success", "Review deleted!");
  res.redirect(`/listings/${id}`);
};
