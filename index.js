const employees = [
  { id: 1, name: 'Amit', department: 'Engineering', salary: 80000 },
  { id: 2, name: 'Neha', department: 'HR', salary: 50000 },
  { id: 3, name: 'Rahul', department: 'Engineering', salary: 90000 },
  { id: 4, name: 'Priya', department: 'Engineering', salary: 75000 },
  { id: 5, name: 'Karan', department: 'HR', salary: 60000 },
  { id: 6, name: 'Divya', department: 'Marketing', salary: 70000 },
]

// Task 1 - Filter employees
// Return employees whose salary is greater than 70000.

function filterEmployees(employees, threshold) {
  return employees.filter((employee) => employee.salary > threshold)
}
// console.log(filterEmployees(employees, 70000))

// Task 2 — Transform employee data
// Return an array containing only employee names.

function getEmployeeNames(employees) {
  return employees.map((employee) => employee.name)
}
// console.log(getEmployeeNames(employees))

// Task 3 — Calculate total salary
// Calculate the total salary of all employees.

function getTotalSalary(employees) {
  return employees.reduce((total, employee) => total + employee.salary, 0)
}
// console.log(getTotalSalary(employees))

// Task 4 — Group employees by department
// Return employees grouped by department.
function groupEmployeesByDepartment(employees) {
  return employees.reduce((group, employee) => {
    const department = employee.department

    if (!group[department]) {
      group[department] = []
    }

    group[department].push(employee)

    return group
  }, Object.create(null))
}

// console.log(groupEmployeesByDepartment(employees))

// Task 5 — Find highest-paid employee
// Return the employee with the highest salary.

function getHighestPaidEmployee(employees) {
  return employees.reduce((highest, employee) => {
    if (highest === null || employee.salary > highest.salary) {
      return employee
    }
    return highest
  }, null)
}
// console.log(getHighestPaidEmployee(employees))

// Task 6 — Department salary summary
// Return an object where each department has:
// - Total salary.
// - Number of employees.
// - Average salary.

function getDepartmentSalarySummary(employees) {
  return employees.reduce((summary, employee) => {
    const department = employee.department

    if (!summary[department]) {
      summary[department] = {
        totalSalary: 0,
        employeeCount: 0,
        averageSalary: 0,
      }
    }

    const departmentSummary = summary[department]
    departmentSummary.totalSalary += employee.salary
    departmentSummary.employeeCount += 1
    departmentSummary.averageSalary =
      departmentSummary.totalSalary / departmentSummary.employeeCount

    return summary
  }, Object.create(null))
}

// console.log(getDepartmentSalarySummary(employees))

// Task 7 — get last name based on condition
// Return an array with name whose salary is less than 70000:

// function getNamesBelowSalary(employees, threshold) {
//   return employees
//     .filter((employee) => employee.salary < threshold)
//     .map((employee) => employee.name)
// }

// console.log(getNamesBelowSalary(employees, 70000)) // ['Neha', 'Karan']

function getNamesBelowSalary(employees, threshold) {
  return employees.reduce((names, employee) => {
    if (employee.salary < threshold) {
      names.push(employee.name)
    }
    return names
  }, [])
}

console.log(getNamesBelowSalary(employees, 70000)) // ['Neha', 'Karan']

// 1. Employees in a department
function getEmployeesByDepartment(employees, department) {
  return employees.filter((employee) => employee.department === department)
}

// 2. Employees within a salary range, inclusive
function getEmployeesInSalaryRange(employees, min, max) {
  return employees.filter(
    (employee) => employee.salary >= min && employee.salary <= max,
  )
}

// 3. Employee IDs
function getEmployeeIds(employees) {
  return employees.map((employee) => employee.id)
}

// 4. Employee names and departments
function getEmployeeDirectory(employees) {
  return employees.map(({ name, department }) => ({ name, department }))
}

// 5. Names of employees in a department
function getNamesByDepartment(employees, department) {
  return employees
    .filter((employee) => employee.department === department)
    .map((employee) => employee.name)
}

// 6. Average salary; null means there are no employees
function getAverageSalary(employees) {
  if (employees.length === 0) return null

  const total = employees.reduce((sum, employee) => sum + employee.salary, 0)
  return total / employees.length
}

// 7. Employee count by department
function countEmployeesByDepartment(employees) {
  return employees.reduce((counts, employee) => {
    counts[employee.department] = (counts[employee.department] || 0) + 1
    return counts
  }, Object.create(null))
}

// 8. Total salary by department
function getSalaryTotalsByDepartment(employees) {
  return employees.reduce((totals, employee) => {
    totals[employee.department] =
      (totals[employee.department] || 0) + employee.salary
    return totals
  }, Object.create(null))
}
