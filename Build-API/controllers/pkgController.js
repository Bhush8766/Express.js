const packages = require('../data/package');



// add packages

const addPackage = (req, res) => {

    try {

        const {
            id,
            packageName,
            location,
            days,
            price
        } = req.body;

        const newPackage = {
            id,
            packageName,
            location,
            days,
            price
        };

        packages.push(newPackage);

        res.status(201).send({
            msg: "Package added successfully"
        });

    } catch (error) {

        res.status(500).send({
            msg: "Server Error"
        });

    }

};



// get all packages

const getAllPackages = (req, res) => {

    try {

        res.status(200).send({
            packages
        });

    } catch (error) {

        res.status(500).send({
            msg: "Server Error"
        });

    }

};



// get package by id

const getPackageById = (req, res) => {

    const { id } = req.params;

    try {

        const packageData =
            packages.find((pkg) => pkg.id == id);

        if (!packageData) {

            return res.status(404).send({
                msg: "Package not found"
            });

        }

        res.status(200).send({
            package: packageData
        });

    } catch (error) {

        res.status(500).send({
            msg: "Server Error"
        });

    }

};



// update package

const updatePackage = (req, res) => {

    const { id } = req.params;

    try {

        const index =
            packages.findIndex((pkg) => pkg.id == id);

        if (index == -1) {

            return res.status(404).send({
                msg: "Package not found"
            });

        }

        packages[index] = {
            ...packages[index],
            ...req.body
        };

        res.status(200).send({
            msg: "Package updated successfully"
        });

    } catch (error) {

        res.status(500).send({
            msg: "Server Error"
        });

    }

};


// delete package

const deletePackage = (req, res) => {

    const { id } = req.params;

    try {

        const index =
            packages.findIndex((pkg) => pkg.id == id);

        if (index == -1) {

            return res.status(404).send({
                msg: "Package not found"
            });

        }

        const deletedPackage =
            packages.splice(index, 1);

        res.status(200).send({
            msg: "Package deleted successfully"
        });

    } catch (error) {

        res.status(500).send({
            msg: "Server Error"
        });

    }

};



// Search by Location

const searchByLocation = (req, res) => {

    const { location } = req.query;

    try {

        const filteredPackages =
            packages.filter(
                (pkg) =>
                    pkg.location.toLowerCase() ===
                    location.toLowerCase()
            );

        res.status(200).send({
            packages: filteredPackages
        });

    } catch (error) {

        res.status(500).send({
            msg: "Server Error"
        });

    }

};





module.exports = {
    addPackage,
    getAllPackages,
    getPackageById,
    updatePackage,
    deletePackage,
    searchByLocation
};