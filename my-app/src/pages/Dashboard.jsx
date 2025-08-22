import { useDispatch } from "react-redux";
import { logout } from "../auth/authSlice";

function Dashboard() {
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Welcome to Dashboard 🎉</h1>
      <button onClick={() => dispatch(logout())}>Logout</button>
    </div>
  );
}

export default Dashboard;
