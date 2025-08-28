import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Home from "./Home";
import { removeFromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { NavLink } from "react-router-dom";
const Paste = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();
  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handelDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
  }

  return (
    <div>
      <input
        className="p-2 rounded-2xl w-160 mt-5 bg-black"
        type="search"
        placeholder="search here"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="flex flex-col gap-5 mt-5">
        {filteredData.length > 0 &&
          filteredData.map((paste) => {
            return (
              <div className="border rounded-2xl p-2" key={paste?._id}>
                <div className="flex justify-center text-xl font-bold text-white mb-3 px-4 py-2 bg-gray-800 rounded-lg">
                  {paste.title}
                </div>
                <div className="flex justify-center text-gray-300 bg-gray-900 p-4 rounded-lg whitespace-pre-wrap break-words max-h-40 overflow-y-auto">
                  {paste.content}
                </div>

                <div className="flex flex-row gap-4 place-content-evenly h-10  mt-1.5">
                  <button>
                    <NavLink to={`/?pasteId=${paste?._id}`}>Edit</NavLink>
                  </button>

                  <button>
                    <NavLink to={`/pastes/${paste?._id}`}>View</NavLink>
                  </button>

                  <button onClick={() => handelDelete(paste?._id)}>
                    Delete
                  </button>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(paste?.content);
                      toast.success("Copied to clipboard");
                    }}
                  >
                    Copy
                  </button>

                  <button>Share</button>
                </div>

                <div className="text-sm text-gray-400 text-center mt-1.5 mb-0">
                  {new Date(paste.createAt).toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Paste;
