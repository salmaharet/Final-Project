import React, { useEffect, useState } from "react";
import axios from "axios";

const Discussions = () => {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
   axios.get("http://localhost:5000/api/admin/discussions").then(res => {
      setRooms(res.data);
    });
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Discussion Rooms</h2>

      <div className="grid grid-cols-1 gap-6">
        {rooms.map((room) => (
          <div
            key={room._id}
            className="bg-white p-5 rounded-lg shadow flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold">{room.title}</h3>
              <p className="text-gray-500 text-sm">{room.members || 0} members</p>
            </div>

            <button className="bg-purple-600 text-white px-4 py-1 rounded-lg">
              Join
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Discussions;
