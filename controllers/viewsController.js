const { MAPBOX_TOKEN, MAPBOX_STYLE } = require('../config/dev');
const Tour = require('../models/tourModel');
const User = require('../models/userModel');
const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');

exports.getOverview = catchAsync(async (req, res, next) => {
  // get tour data from collection
  const tours = await Tour.find();

  // build template

  // render template with tour data
  res.status(200).render('overview', {
    title: 'All Tours',
    tours: tours,
  });
});

exports.getTour = catchAsync(async (req, res, next) => {
  // get tour data, including guides and reviews
  const tour = await Tour.findOne({ slug: req.params.slug }).populate({
    path: 'reviews',
    fields: 'review rating user',
  });

  if (!tour) {
    return next(new AppError('There is no tour with that name', 404));
  }
  // build template

  // render template with all data

  res.status(200).render('tour', {
    title: `${tour.name} Tour`,
    tour: tour,
    mapboxToken: MAPBOX_TOKEN,
    mapboxStyle: MAPBOX_STYLE,
  });
});

exports.getLoginForm = (req, res) => {
  res.status(200).render('login', {
    title: `Log in to NaTours`,
  });
};

exports.getAccount = (req, res) => {
  res.status(200).render('account', {
    title: `Your Account`,
  });
};

exports.updateUserData = catchAsync(async (req, res, next) => {
  const updatedUser = await User.findByIdAndUpdate(
    req.user.id,
    {
      name: req.body.name,
      email: req.body.email,
    },
    {
      new: true,
      runValidators: true,
    },
  );

  res.status(200).render('account', {
    title: 'Your Account',
    data: updatedUser,
  });
});
