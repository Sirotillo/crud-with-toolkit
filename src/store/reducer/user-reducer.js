import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userList: [],
  count: 0,
};

const user = createSlice({
  name: "userList",
  initialState,
  reducers: {
    addUser: (state, action) => {
      const isAvalable = state.userList.find(
        (item) => item?.userName === action?.payload.userName
      );

      if (!isAvalable) {
        return {
          ...state,
          count: state.count + 1,
          userList: [...state.userList, action.payload],
        };
      }
      return state;
    },
    removeUser: (state, action) => {
      state.userList = state.userList.filter(
        (item) => item.id !== action.payload
      );
      state.count = state.userList.length;
    },
    updateUser: (state, action) => {
      const { id, userName } = action.payload;
      const exitUser = state.userList.find((item) => item.id === id);

      if (exitUser) {
        exitUser.userName = userName;
      }
    },
  },
});

export default user.reducer;

export const { addUser, removeUser, updateUser } = user.actions;
