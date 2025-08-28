// // import React from 'react'
// import React, { useState } from "react";
// import { useParams, useSearchParams } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { addToPastes, pasteSlice, updateToPastes } from "../redux/pasteSlice";
// import { useEffect } from "react";
// import toast from "react-hot-toast";
// const ViewPaste = () => {

//   const {id} = useParams();

//   const allPastes = useSelector((state) => state.paste.pastes);

//   const paste = allPastes.filter((p) => p._id === id)[0];

//   return (
//         <div className="place-content-between">
//       <div className="flex flex-row gap-10 ">
//         <input
//           type="text"
//           className="p-2 rounded-2xl place-content-evenly mt-2 border-2 "
//           placeholder="enter title here"
//           value={paste.title}
//           onChange={(e) => setTitle(e.target.value)}
//           disabled
//         />

//         {/* <button
//           className={`p-2 rounded-2xl place-content-evenly mt-2 border-2 ${
//             pasteId ? "bg-yellow-300 rounded-2xl" : ""
//           }`}
//           onClick={createPaste}
//         >
//           {pasteId ? "Update My Paste" : "Create My Paste"}
//         </button> */}
//       </div>
//       <div>
//         <textarea
//           className="rounded-2xl mt-4 min-w-96 p-4 border-2"
//           value={`${paste.content}`}
//           placeholder="Enter content Here"
//           onChange={(e) => setValue(e.target.value)}
//           rows={5}
//           disabled
//         >
//         </textarea>

//         <div className="flex justify-center mt-4">
//           <button
//             onClick={() => {
//               navigator.clipboard.writeText(paste?.content);
//               toast.success("Copied to clipboard");
//             }}
//             className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition"
//           >
//             Copy Content
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default ViewPaste

// import React from 'react'
import React, { useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";
import { useEffect } from "react";
import toast from "react-hot-toast";

const ViewPaste = () => {
  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.pastes);
  const paste = allPastes.filter((p) => p._id === id)[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(paste.content);
    toast.success("Copied to clipboard!");
  };

  if (!paste) {
    return <div className="text-center mt-10">Paste not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-gray-800 rounded-2xl p-6 shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-white">{paste.title}</h1>
          <button
            onClick={handleCopy}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
            Copy Content
          </button>
        </div>

        <div className="bg-gray-900 rounded-xl p-4 min-h-[200px]">
          <pre className="whitespace-pre-wrap text-gray-100">
            {paste.content}
          </pre>
        </div>

        <div className="mt-4 text-sm text-gray-400 text-right">
          Created:{" "}
          {new Date(paste.createAt).toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>
    </div>
  );
};

export default ViewPaste;
