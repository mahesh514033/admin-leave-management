import Layout from "../components/Layout";
import { leaveSettings } from "../data/leaveData";

function LeaveSettings() {
  return (
    <Layout>
      <div className="settings-container">

        <div className="form-card">
          <h2>Create Leave Settings</h2>

          <input
            type="text"
            placeholder="Leave Plan Name"
          />

          <input
            type="number"
            placeholder="Duration"
          />

          <select>
            <option>Activate Leave Recall?</option>
            <option>Yes</option>
            <option>No</option>
          </select>

          <select>
            <option>Leave Allocation</option>
            <option>Annual Leave</option>
            <option>Sick Leave</option>
            <option>Maternity Leave</option>
          </select>

          <textarea
            rows="4"
            placeholder="Reason for Recall"
          ></textarea>

          <button className="create-btn">
            Create
          </button>
        </div>

        <div className="table-card">
          <h2>Manage Leave Settings</h2>

          <table>
            <thead>
              <tr>
                <th>Leave Plan</th>
                <th>Duration</th>
                <th>Recall</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {leaveSettings.map((item) => (
                <tr key={item.id}>
                  <td>{item.leavePlan}</td>
                  <td>{item.duration}</td>
                  <td>{item.recall}</td>
                  <td>
                    <button className="action-btn">
                      Actions
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </div>
    </Layout>
  );
}

export default LeaveSettings;