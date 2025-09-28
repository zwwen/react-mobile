/**
 * name : 路由名称
 * path : 路径
 * component : 组件
 * children : 子路由
 * meta : 路由元信息
 *
 */
import { lazy } from "react";
import { Navigate } from "react-router-dom";
import Home from "@/views/Home";
const routes = [
  {
    path: "/",
    component: () => <Navigate to="/home" />,
  },
  {
    path: "/dashboard",
    name: "dashboard",
    component: lazy(() => import("@/views/DashBoard.jsx")),
    meta: { title: "数据看板" },
  },
  {
    path: "/home",
    name: "home",
    component: Home,
    meta: { title: "首页" },
  },
  {
    path: "/list",
    name: "list",
    component: lazy(() => import("@/views/List.jsx")),
    meta: { title: "产品列表" },
  },
  {
    path: "/detail/:id",
    name: "detail",
    component: lazy(() => import("@/views/Detail.jsx")),
    meta: { title: "产品详情" },
  },
  {
    path: "/personal",
    name: "personal",
    component: lazy(() => import("@/views/Personal.jsx")),
    meta: { title: "个人中心" },
  },
  {
    path: "/updatePersonal",
    name: "updatePersonal",
    component: lazy(() => import("@/views/UpdatePersonal.jsx")),
    meta: { title: "更新个人信息" },
  },
  {
    path: "/login",
    name: "login",
    component: lazy(() => import("@/views/Login.jsx")),
    meta: { title: "登录注册" },
  },

  {
    path: "/star",
    name: "star",
    component: lazy(() => import("@/views/Star.jsx")),
    meta: { title: "收藏中心" },
  },
  {
    path: "*",
    component: lazy(() => import("@/views/NotFound.jsx")),
    meta: { title: "404" },
  },
];
export default routes;
