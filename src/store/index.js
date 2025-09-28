import { createStore, applyMiddleware } from "redux";
import reduxLogger from "redux-logger";
import reduxPromise from "redux-promise";
import reducers from "./reducers";
const store = createStore(reducers, applyMiddleware(reduxLogger, reduxPromise));

export default store;
