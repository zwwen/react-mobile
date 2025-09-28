import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Badge, TabBar } from "antd-mobile";
import {
  AppOutline,
  HeartOutline,
  HeartFill,
  UnorderedListOutline,
  UserOutline,
} from "antd-mobile-icons";
export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
  const { pathname } = location;
  const tabs = [
    {
      key: "/home",
      title: "首页",
      icon: <AppOutline />,
      badge: Badge.dot,
    },
    {
      key: "/list",
      title: "待办",
      icon: <UnorderedListOutline />,
      badge: "5",
    },
    {
      key: "/star",
      title: "收藏",
      icon: (active) => (active ? <HeartFill /> : <HeartOutline />),
      badge: "99+",
    },
    {
      key: "/personal",
      title: "我的",
      icon: <UserOutline />,
    },
  ];
  const setRouteActive = (value) => {
    navigate(value);
  };
  //   根据不同的路由切换判断是否要显示底部导航
  const [showFooter, setShowFooter] = useState(true);
  useEffect(() => {
    const footerPaths = ["/login", "/updatePersonal", "/detail", "/dashboard"];
    if (pathname.indexOf("/detail") !== -1) {
      // 处理带参数的路由
      setShowFooter(false);
      return;
    }
    setShowFooter(!footerPaths.includes(pathname));
  }, [pathname]);
  return (
    showFooter && (
      <TabBar
        safeArea
        activeKey={pathname}
        onChange={(value) => setRouteActive(value)}
      >
        {tabs.map((item) => (
          <TabBar.Item
            key={item.key}
            badge={item.badge}
            icon={item.icon}
            title={item.title}
          />
        ))}
      </TabBar>
    )
  );
}
