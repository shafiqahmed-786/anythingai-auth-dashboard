import { useEffect, useState } from "react";
import axios from "../api/axios";
import Navbar from "../components/Navbar";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await axios.get("/auth/profile");
      setUser(res.data);
    };
    fetchProfile();
  }, []);

  if (!user) return <p className="p-8">Loading...</p>;

  return (
    <>
      <Navbar />
      <div className="p-8 max-w-xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6">Profile</h2>

        <div className="bg-white p-6 rounded shadow">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Joined:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
    </>
  );
}

export default Profile;
