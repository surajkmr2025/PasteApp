// import React, { useState } from "react";
// import { useSearchParams } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { addToPastes, updateToPastes } from "../redux/pasteSlice";
// import { useEffect } from "react";
// const Home = () => {
//   const [title, setTitle] = useState("");
//   const [value, setValue] = useState("");
//   const [searchParams, setSearchParams] = useSearchParams();
//   const pasteId = searchParams.get("pasteId");
//   const dispatch = useDispatch();
//   const allPastes = useSelector((state) => state.paste.pastes);

//   useEffect(() => {
//     if (pasteId) {
//       const paste = allPastes.find((p) => p._id === pasteId);
//       if (paste) {
//         setTitle(paste.title);
//         setValue(paste.content);
//       }
//     }
//   }, [pasteId]);

//   function createPaste() {
//     const paste = {
//       title: title,
//       content: value,
//       _id: pasteId || Date.now().toString(36),
//       createAt: new Date().toISOString(),
//     };

//     if (pasteId) {
//       //update
//       dispatch(updateToPastes(paste));
//     } else {
//       //create
//       dispatch(addToPastes(paste));
//     }

//     //after creation or updation
//     setTitle("");
//     setValue("");
//     setSearchParams({});
//   }

//   return (
//     <div className="place-content-between">
//       <div className="flex flex-row gap-10 ">
//         <input
//           type="text"
//           className="p-2 rounded-2xl place-content-evenly mt-2 border-2 "
//           placeholder="enter title here"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />

//         <button
//           className={`p-2 rounded-2xl place-content-evenly mt-2 border-2 ${
//             pasteId ? "bg-yellow-300 rounded-2xl" : ""
//           }`}
//           onClick={createPaste}
//         >
//           {pasteId ? "Update My Paste" : "Create My Paste"}
//         </button>
//       </div>
//       <div>
//         <textarea
//           className="rounded-2xl mt-4 min-w-96 p-4 border-2"
//           value={value}
//           placeholder="Enter content Here"
//           onChange={(e) => setValue(e.target.value)}
//           rows={5}
//         />
//       </div>
//     </div>
//   );
// };

// export default Home;


import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";
import { useEffect } from "react";
import toast from "react-hot-toast";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId);
      if (paste) {
        setTitle(paste.title);
        setValue(paste.content);
        toast.success("Paste loaded for editing");
      }
    }
  }, [pasteId]);

  function createPaste() {
    if (!title.trim() || !value.trim()) {
      toast.error("Please add both title and content");
      return;
    }

    const paste = {
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createAt: new Date().toISOString(),
    };

    if (pasteId) {
      //update
      dispatch(updateToPastes(paste));
      toast.success("Paste updated successfully");
    } else {
      //create
      dispatch(addToPastes(paste));
    }

    //after creation or updation
    setTitle("");
    setValue("");
    setSearchParams({});
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-8">
        {pasteId ? "Edit Your Paste" : "Create New Paste"}
      </h1>
      
      <div className="bg-gray-800 rounded-2xl p-6 shadow-lg">
        <div className="flex flex-col gap-4 mb-6">
          <input
            type="text"
            className="p-4 rounded-xl bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
            placeholder="Enter title here"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <button
            className={`p-3 rounded-xl font-semibold transition-colors ${
              pasteId 
                ? "bg-yellow-500 hover:bg-yellow-600" 
                : "bg-green-500 hover:bg-green-600"
            }`}
            onClick={createPaste}
          >
            {pasteId ? "Update My Paste" : "Create My Paste"}
          </button>
        </div>
        
        <div>
          <textarea
            className="w-full p-4 rounded-xl bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
            value={value}
            placeholder="Enter content here..."
            onChange={(e) => setValue(e.target.value)}
            rows={8}
          />
        </div>
        
        {pasteId && (
          <div className="mt-4 text-sm text-gray-400">
            Editing existing paste. Changes will be saved when you click "Update My Paste".
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;