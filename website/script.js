const leaveForm = document.getElementById("leaveForm");
const leaveTableBody = document.getElementById("leaveTableBody");

let leaveRequests =
    JSON.parse(localStorage.getItem("leaveRequests")) || [];

// Load data when page opens
window.onload = () => {
    renderTable();
    updateSummary();
};

// Submit Leave Form
leaveForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const employeeName =
        document.getElementById("employeeName").value.trim();

    const employeeId =
        document.getElementById("employeeId").value.trim();

    const department =
        document.getElementById("department").value.trim();

    const leaveType =
        document.getElementById("leaveType").value;

    const startDate =
        document.getElementById("startDate").value;

    const endDate =
        document.getElementById("endDate").value;

    const reason =
        document.getElementById("reason").value.trim();

    // Date Validation
    if (new Date(endDate) < new Date(startDate)) {
        alert("End Date cannot be before Start Date");
        return;
    }

    // Unique Leave ID
    const leaveId =
        "LR-" + Date.now();

    const leaveRequest = {
        leaveId,
        employeeName,
        employeeId,
        department,
        leaveType,
        startDate,
        endDate,
        reason,
        status: "Pending"
    };

    leaveRequests.push(leaveRequest);

    saveToLocalStorage();

    renderTable();

    updateSummary();

    leaveForm.reset();

    alert("Leave Request Submitted Successfully");
});

// Save Data
function saveToLocalStorage() {

    localStorage.setItem(
        "leaveRequests",
        JSON.stringify(leaveRequests)
    );
}

// Render Table
function renderTable() {

    leaveTableBody.innerHTML = "";

    leaveRequests.forEach((leave, index) => {

        let statusClass = "";

        if (leave.status === "Pending") {
            statusClass = "pending";
        }
        else if (leave.status === "Approved") {
            statusClass = "approved";
        }
        else {
            statusClass = "rejected";
        }

        const row = `
        <tr>

            <td>${leave.leaveId}</td>
            <td>${leave.employeeName}</td>
            <td>${leave.employeeId}</td>
            <td>${leave.department}</td>
            <td>${leave.leaveType}</td>
            <td>${leave.startDate}</td>
            <td>${leave.endDate}</td>

            <td class="${statusClass}">
                ${leave.status}
            </td>

            <td>

                <button
                    class="approve-btn"
                    onclick="approveLeave(${index})">
                    Approve
                </button>

                <button
                    class="reject-btn"
                    onclick="rejectLeave(${index})">
                    Reject
                </button>

            </td>

        </tr>
        `;

        leaveTableBody.innerHTML += row;
    });
}

// Approve Leave
function approveLeave(index) {

    leaveRequests[index].status = "Approved";

    saveToLocalStorage();

    renderTable();

    updateSummary();
}

// Reject Leave
function rejectLeave(index) {

    leaveRequests[index].status = "Rejected";

    saveToLocalStorage();

    renderTable();

    updateSummary();
}

// Update Summary Dashboard
function updateSummary() {

    const total =
        leaveRequests.length;

    const pending =
        leaveRequests.filter(
            leave => leave.status === "Pending"
        ).length;

    const approved =
        leaveRequests.filter(
            leave => leave.status === "Approved"
        ).length;

    const rejected =
        leaveRequests.filter(
            leave => leave.status === "Rejected"
        ).length;

    document.getElementById("totalCount").textContent =
        total;

    document.getElementById("pendingCount").textContent =
        pending;

    document.getElementById("approvedCount").textContent =
        approved;

    document.getElementById("rejectedCount").textContent =
        rejected;
}