const express = require('express')
const empController = require('../controllers/empController')

const router = express.Router()

router.get('/getAllEmp', empController.getAllEmp)

router.post('/createEmp', empController.createEmp)

router.delete('/deleteEmp/:ID', empController.deleteEmp)

router.put('/updateEmp/:id', empController.updateEmp)

router.get('/getEmp/:id', empController.getEmpById)

router.get('/department/search', empController.getDepartmentWiseEmp)

router.get('/joining/month', empController.getJoiningMonthWiseEmp)

router.get('/birthday/month', empController.getBirthdayMonthEmp)


// http://localhost:5004/emp/getAllEmp
// http://localhost:5004/emp/createEmp
module.exports = router