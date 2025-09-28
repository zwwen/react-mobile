import * as TYPES from "../action-types";
import _ from "@/utils";
let initail = {
  homeList: null,
};
export default function homeReducer(state = initail, action) {
  state = _.clone(true, state);
  switch (action.type) {
    case TYPES.HOME_LIST:
      state.homeList = action.list;
      break;

    default:
      state.homeList = action.list;
      break;
  }
  return state;
}
