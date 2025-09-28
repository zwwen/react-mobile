import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { NavBar } from "antd-mobile";
export default function Header() {
  // 根据不同的路由切换标题
  const [title, setTitle] = useState("");
  //   根据不同的路由切换判断是否要显示标题栏
  const [showHeader, setShowHeader] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  //   console.log(location);
  const back = () => {
    navigate(-1);
  };
  useEffect(() => {
    const titles = {
      "/home": "首页",
      "/list": "待办",
      "/star": "收藏",
      "/personal": "个人中心",
      "/dashboard": "数据看板",
      "/detail": "产品详情",
      "/updatePersonal": "更新个人信息",
      "/login": "登录注册",
    };
    const path = location.pathname;
    if (path.indexOf("/detail") !== -1) {
      // 处理带参数的路由
      setTitle("产品详情");
      return;
    }
    setTitle(titles[path] || "");
    // 判断是否显示标题栏
    const headerPaths = [
      "/login",
      "/updatePersonal",
      "/detail",
      "/dashboard",
      "",
    ];
    if (path.indexOf("/detail") !== -1) {
      // 处理带参数的路由
      setShowHeader(false);
      return;
    }
    setShowHeader(!headerPaths.includes(path));
  }, [location.pathname]);

  return (
    showHeader && (
      <header className="app-header">
        <NavBar onBack={back}>{title}</NavBar>
      </header>
    )
  );
}
