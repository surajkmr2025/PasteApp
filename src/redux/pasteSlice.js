import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast'
const initialState = {
    pastes: localStorage.getItem("pastes")
    ? JSON.parse(localStorage.getItem("pastes"))
    : []
}

export const pasteSlice = createSlice({
  name: 'pastes',
  initialState,
  reducers: {
    addToPastes: (state, action) => {
      const paste = action.payload;

      //add a check -> Paste already exist case or 
      // title already exist
      
      const isExist = state.pastes.some(
      (p) => p.title === paste.title || p.content === paste.content
      );

      if (isExist) {
        alert("Paste with same title or content already exists!");
      }else{

        state.pastes.push(paste);
        localStorage.setItem('pastes', JSON.stringify(state.pastes));
        toast("Paste Created Sucessfully")
      }
    },
    updateToPastes: (state, action) => {
      const paste = action.payload;
      const index = state.pastes.findIndex((item) => item._id === paste._id);

      if(index >= 0){
        state.pastes[index] = paste;

        localStorage.setItem("pastes", JSON.stringify(state.pastes));

        toast.success("paste Updated");
      }
    },
    resetAllPastes: (state, action) => {
      state.pastes = [];

      localStorage.removeItem("pastes");
    },
    removeFromPastes: (state, action) => {
      const pasteId = action.payload;

      console.log(pasteId);
      const index = state.pastes.findIndex((item) => item._id === pasteId);

      if (index >= 0) {
        state.pastes.splice(index, 1);

        localStorage.setItem("pastes", JSON.stringify(state.pastes));

        toast.success("Paste deleted");
      }
    },
  },
})

// Action creators are generated for each case reducer function
export const { addToPastes, removeToPastes, resetAllPastes,  removeFromPastes, updateToPastes} = pasteSlice.actions

export default pasteSlice.reducer