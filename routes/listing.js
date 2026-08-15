const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listing.js");
const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });

router.put("/:id", validateListing,wrapAsync (async (req, res) => {
    if(!req.body.listing) {
        throw new ExpressError(400, "Send validdata for listing");
    } 
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id, {...req.body.listing });
    res.redirect(`/listings/${id}`);
}));

router.route("/")
.get(wrapAsync (listingController.index))
.post(isLoggedIn, upload.single("image"), validateListing, wrapAsync (listingController.createListing));


//new route
router.get("/new", isLoggedIn, listingController.renderNewForm);


router.route("/:id")
.get(wrapAsync (listingController.showListings))
.put(validateListing, isLoggedIn, isOwner, upload.single("listing[image]"), wrapAsync (listingController.updateListing))
.delete(isLoggedIn, isOwner, wrapAsync (listingController.deleteListing));


//edit route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync (listingController.editListing));


module.exports = router;