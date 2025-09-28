import { Toast } from "antd-mobile";
import * as TYPES from "../action-types";
import { getHomeList } from "@/api/index";
const homeAction = {
  async queryAllList() {
    // 异步获取服务器的数据派发任务
    let list = [];
    try {
      list = await getHomeList();
    } catch (error) {
      return Toast.show({
        icon: "fail",
        content: "获取数据失败~",
      });
    }
    return {
      type: TYPES.HOME_LIST,
      list,
    };
  },
};

export default homeAction;
