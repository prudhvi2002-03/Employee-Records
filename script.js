let employees = JSON.parse(localStorage.getItem('employees')) || [];
let editIndex = null;

// Render Employee List
function renderEmployees() {
  const tbody = document.querySelector('#employeeTable tbody');
  tbody.innerHTML = '';

  const statusFilter = document.getElementById('statusFilter').value;
  const designationFilter = document.getElementById('designationFilter').value;
  const searchFilter = document.getElementById('searchFilter').value.toLowerCase();

  employees.forEach((emp, index) => {
    const isActive = !emp.dateOfExit || new Date(emp.dateOfExit) > new Date();
    const status = isActive ? 'Active' : 'Inactive';

    if (
      (statusFilter === 'all' || status === statusFilter) &&
      (designationFilter === 'all' || emp.empDesignation === designationFilter) &&
      (Object.values(emp).some(val => String(val).toLowerCase().includes(searchFilter)))
    ) {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${emp.empId}</td>
        <td>${emp.empName}</td>
        <td>${emp.empDesignation}</td>
        <td>${emp.empSalary}</td>
        <td>${emp.dateOfJoining}</td>
        <td>${emp.dateOfExit || 'N/A'}</td>
        <td>${status}</td>
        <td>
          <button onclick="editEmployee(${index})">Edit</button>
          <button onclick="deleteEmployee(${index})">Delete</button>
        </td>
      `;
      tbody.appendChild(row);
    }
  });
}

// Add/Edit Employee
document.getElementById('employeeForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const empId = document.getElementById('empId').value || Date.now().toString();
  const empName = document.getElementById('empName').value;
  const empDesignation = document.getElementById('empDesignation').value;
  const empSalary = document.getElementById('empSalary').value;
  const dateOfJoining = document.getElementById('dateOfJoining').value;
  const dateOfExit = document.getElementById('dateOfExit').value;

  const employee = {
    empId,
    empName,
    empDesignation,
    empSalary,
    dateOfJoining,
    dateOfExit,
  };

  if (editIndex !== null) {
    employees[editIndex] = employee;
    editIndex = null;
  } else {
    employees.push(employee);
  }

  localStorage.setItem('employees', JSON.stringify(employees));
  renderEmployees();
  this.reset();
});

// Edit Employee
function editEmployee(index) {
  const emp = employees[index];
  document.getElementById('empId').value = emp.empId;
  document.getElementById('empName').value = emp.empName;
  document.getElementById('empDesignation').value = emp.empDesignation;
  document.getElementById('empSalary').value = emp.empSalary;
  document.getElementById('dateOfJoining').value = emp.dateOfJoining;
  document.getElementById('dateOfExit').value = emp.dateOfExit;
  editIndex = index;
}

// Delete Employee
function deleteEmployee(index) {
  employees.splice(index, 1);
  localStorage.setItem('employees', JSON.stringify(employees));
  renderEmployees();
}

// Initialize Filters
function initFilters() {
  const designationFilter = document.getElementById('designationFilter');
  const designations = [...new Set(employees.map(emp => emp.empDesignation))];
  designations.forEach(des => {
    const option = document.createElement('option');
    option.value = des;
    option.textContent = des;
    designationFilter.appendChild(option);
  });
}

// Event Listeners for Filters
document.getElementById('statusFilter').addEventListener('change', renderEmployees);
document.getElementById('designationFilter').addEventListener('change', renderEmployees);
document.getElementById('searchFilter').addEventListener('input', renderEmployees);

// Initial Render
initFilters();
renderEmployees();