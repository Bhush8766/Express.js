const emp = [
    {
        id: 1,
        name: "Rahul Sharma",
        email: "rahul.sharma@example.com",
        address: "Pune, Maharashtra",
        contactNumber: "9876543210",
        dateOfBirth: "1998-04-12",
        joiningDate: "2023-01-15",
        department: "IT",
    },
    {
        id: 2,
        name: "Priya Verma",
        email: "priya.verma@example.com",
        address: "Mumbai, Maharashtra",
        contactNumber: "9876501234",
        dateOfBirth: "1997-08-21",
        joiningDate: "2022-06-10",
        department: "HR",
    },
    {
        id: 3,
        name: "Amit Joshi",
        email: "amit.joshi@example.com",
        address: "Nashik, Maharashtra",
        contactNumber: "9988776655",
        dateOfBirth: "1995-11-05",
        joiningDate: "2021-03-18",
        department: "Finance",
    },
    {
        id: 4,
        name: "Sneha Patil",
        email: "sneha.patil@example.com",
        address: "Nagpur, Maharashtra",
        contactNumber: "9765432109",
        dateOfBirth: "1999-02-14",
        joiningDate: "2024-02-01",
        department: "Marketing",
    },
    {
        id: 5,
        name: "Rohit Mehta",
        email: "rohit.mehta@example.com",
        address: "Delhi, India",
        contactNumber: "9123456780",
        dateOfBirth: "1996-07-30",
        joiningDate: "2020-11-25",
        department: "Sales",
    },
    {
        id: 6,
        name: "Anjali Kulkarni",
        email: "anjali.kulkarni@example.com",
        address: "Bangalore, Karnataka",
        contactNumber: "9012345678",
        dateOfBirth: "1994-09-18",
        joiningDate: "2019-08-12",
        department: "IT",
    },
    {
        id: 7,
        name: "Vikas Singh",
        email: "vikas.singh@example.com",
        address: "Lucknow, Uttar Pradesh",
        contactNumber: "8899776655",
        dateOfBirth: "1993-05-09",
        joiningDate: "2018-04-22",
        department: "Operations",
    },
    {
        id: 8,
        name: "Neha Gupta",
        email: "neha.gupta@example.com",
        address: "Jaipur, Rajasthan",
        contactNumber: "9345678901",
        dateOfBirth: "2000-01-11",
        joiningDate: "2023-09-05",
        department: "Support",
    },
    {
        id: 9,
        name: "Karan Malhotra",
        email: "karan.malhotra@example.com",
        address: "Chandigarh, Punjab",
        contactNumber: "9988123456",
        dateOfBirth: "1997-12-27",
        joiningDate: "2022-12-15",
        department: "Admin",
    },
    {
        id: 10,
        name: "Pooja Nair",
        email: "pooja.nair@example.com",
        address: "Kochi, Kerala",
        contactNumber: "9877012345",
        dateOfBirth: "1998-06-03",
        joiningDate: "2021-07-19",
        department: "Research",
    }
];

const getAllEmp = (req, res) => {
    try {
        res.status(200).send({ employee: emp })
    } catch (error) {
        res.status(500).send({ msg: "Server  error" })
    }
}


function createEmp(req, res) {
    try {
        const { name, email, address, contactNumber, dateOfBirth, joiningDate, department } = req.body

        newEmp = {
            name: name,
            email: email,
            address: address,
            contactNumber: contactNumber,
            dateOfBirth: dateOfBirth,
            joiningDate: joiningDate,
            department: department
        }

        emp.push(newEmp)

        res.status(200).send({ msg: "Emp added Successfully" })
    }
    catch (error) {
        res.status(500).send({ msg: "server error" })
    }
}


function deleteEmp(req, res) {
    const { ID } = req.params;

    try {
        const index = emp.findIndex((e) => e.id == ID)
        if (index == -1) {
            res.status(400).send({ msg: "Empoloyee not found" })
        }
        emp.splice(index, 1)
        res.status(200).send({ msg: "emp delete successfully" })
    }
    catch (error) {
        res.status(500).send({ ms: "server error" })
    }

}


const updateEmp = (req, res) => {
    const { id } = req.params;
    const { address } = req.body

    try {
        const index = emp.findIndex((e) => e.id == id)
        console.log(index)
        if (index == -1) {
            res.status(400).send({ msg: "Employee not found" })
        }
        emp[index].address = address
        res.status(200).send({ msg: "emp updated successfully" })

    } catch (error) {
        res.status(500).send({ ms: "server error" })
    }
}



const getEmpById = (req, res) => {

    const { id } = req.params

    try {

        const employee = emp.find((e) => e.id == id)

        if (!employee) {
            return res.status(404).send({
                msg: "Employee not found"
            })
        }

        res.status(200).send({
            employee
        })

    } catch (error) {

        res.status(500).send({
            msg: "Server error"
        })

    }
}




const getDepartmentWiseEmp = (req, res) => {

    const { department } = req.query

    try {

        const employees = emp.filter(
            (e) => e.department.toLowerCase() === department.toLowerCase()
        )

        res.status(200).send({
            employee: employees
        })

    } catch (error) {

        res.status(500).send({
            msg: "Server error"
        })

    }
}





const getJoiningMonthWiseEmp = (req, res) => {

    const { month } = req.query

    try {

        const employees = emp.filter((e) => {

            const joiningMonth =
                new Date(e.joiningDate).getMonth() + 1

            return joiningMonth == month
        })

        res.status(200).send({
            employee: employees
        })

    } catch (error) {

        res.status(500).send({
            msg: "Server error"
        })

    }
}






const getBirthdayMonthEmp = (req, res) => {

    try {

        const currentMonth =
            new Date().getMonth() + 1

        const employees = emp.filter((e) => {

            const birthMonth =
                new Date(e.dateOfBirth).getMonth() + 1

            return birthMonth == currentMonth
        })

        res.status(200).send({
            employee: employees
        })

    } catch (error) {

        res.status(500).send({
            msg: "Server error"
        })

    }
}






module.exports = {
    getAllEmp,
    createEmp,
    deleteEmp,
    updateEmp,
    getEmpById,
    getDepartmentWiseEmp,
    getJoiningMonthWiseEmp,
    getBirthdayMonthEmp
}