const express = require('express');

const router = express.Router();

const {
  addPackage,
  getAllPackages,
  getPackageById,
  updatePackage,
  deletePackage,
  searchByLocation
} = require('../controllers/pkgController');



router.post('/packages', addPackage);


router.get('/packages', getAllPackages);


router.get('/packages/:id', getPackageById);


router.patch('/packages/:id', updatePackage);


router.delete('/packages/:id', deletePackage);


router.get('/packages/search/location', searchByLocation);



module.exports = router;











// GET     http://localhost:5003/packages

// GET     http://localhost:5003/packages/1

// POST    http://localhost:5003/packages

// PATCH   http://localhost:5003/packages/1

// DELETE  http://localhost:5003/packages/1

// GET     http://localhost:5003/packages/search/location?location=Goa