const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware");

const listingsController = require("../controller/listings.js");

//Index route   -------     all listing are views
router.get("/", wrapAsync(listingsController.index));

//New route   ------     create a new listing
router.get("/new", isLoggedIn, listingsController.renderNewForm);

//Show route      ---------         click and one listing show
router.get("/:id", wrapAsync(listingsController.showListings));

//Create route      ----     created new listing are submitted
router.post("/", validateListing, wrapAsync(listingsController.createListing));

//Edit route
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingsController.renderEditForm)
);

//Update route
router.put(
  "/:id",
  isLoggedIn,
  isOwner,
  validateListing,
  wrapAsync(listingsController.updateListing)
);

//Delete route
router.delete(
  "/:id",
  isLoggedIn,
  isOwner,
  wrapAsync(listingsController.destroyListing)
);

module.exports = router;
