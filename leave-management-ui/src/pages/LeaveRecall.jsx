function LeaveRecall() {
  return (
    <div className="recall-card">

      <h2>Leave Recall</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Duration</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Type</th>
            <th>Remarks</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>John Smith</td>
            <td>5</td>
            <td>10/08/2026</td>
            <td>15/08/2026</td>
            <td>Annual</td>
            <td>Family Event</td>
            <td>
              <button className="recall-btn">
                Recall
              </button>
            </td>
          </tr>

          <tr>
            <td>David Lee</td>
            <td>3</td>
            <td>05/08/2026</td>
            <td>08/08/2026</td>
            <td>Sick</td>
            <td>Medical</td>
            <td>
              <button className="recall-btn">
                Recall
              </button>
            </td>
          </tr>
        </tbody>
      </table>

    </div>
  );
}

export default LeaveRecall;
