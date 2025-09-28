import http from "@/utils/fetchHttp";
// 获取新闻列表
export const getHomeList = () => {
  return http.get("/api/newsList");
};
