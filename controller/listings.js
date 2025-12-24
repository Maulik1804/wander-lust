const Listing = require("../models/listing.js");
const { connectDB } = require("../utils/db.js");

// Show all listings
module.exports.index = async (req, res) => {
  await connectDB();
  let allListing = await Listing.find({})
    .select("title price location image")
    .lean();
  res.render("listings/index.ejs", { allListing });
};

// Render the form to create a new listing
module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs");
};

// Show a single listing
module.exports.showListings = async (req, res) => {
  await connectDB();
  let { id } = req.params;
  let listing = await Listing.findById(id)
    .populate("reviews")
    .populate("owner");
  if (!listing) {
    req.flash("error", "Listing you requested for does not exist!");
    return res.redirect("/listings");
  }
  res.render("listings/show.ejs", { listing });
};

// Create a new listing
module.exports.createListing = async (req, res, next) => {
  await connectDB();
  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;
  await newListing.save();
  req.flash("success", "New Listing Created!");
  res.redirect("/listings");
};

// Render the edit form for a listing
module.exports.renderEditForm = async (req, res) => {
  await connectDB();
  let { id } = req.params;
  let listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing you requested for does not exist!");
    return res.redirect("/listings");
  }
  res.render("listings/edit.ejs", { listing });
};

// Update a listing
module.exports.updateListing = async (req, res) => {
  await connectDB();
  let { id } = req.params;
  await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  req.flash("success", "Listing updated!");
  res.redirect(`/listings/${id}`);
};

// Delete a listing
module.exports.destroyListing = async (req, res) => {
  await connectDB();
  let { id } = req.params;
  await Listing.findByIdAndDelete(id);
  req.flash("success", "Listing deleted!");
  res.redirect("/listings");
};
