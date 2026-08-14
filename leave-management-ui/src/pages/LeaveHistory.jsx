function LeaveHistory() {
  return (
    <div className="history-card">

      <h2>Leave History</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Destination</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Leave Type</th>
            <th>Remarks</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Aman</td>
            <td>Delhi</td>
            <td>01/08/2026</td>
            <td>05/08/2026</td>
            <td>Annual</td>
            <td>Approved</td>
          </tr>

          <tr>
            <td>John</td>
            <td>Mumbai</td>
            <td>10/08/2026</td>
            <td>12/08/2026</td>
            <td>Sick</td>
            <td>Completed</td>
          </tr>
        </tbody>
      </table>

    </div>
  );
}

export default LeaveHistory;