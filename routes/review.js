const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { reviewSchema } = require("../schema.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const review = require("../models/review.js");
const { validateReview } = require("../middleware.js");

const reviewController = require("../controller/reviews.js");

//POST review route

router.post("/", validateReview, wrapAsync(reviewController.createReview));

// Delete review route

router.delete("/:reviewId", wrapAsync(reviewController.destroyReview));

module.exports = router;
