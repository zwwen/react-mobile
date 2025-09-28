import React from "react";
import { HashRouter } from "react-router-dom";
import RouterView from "./router";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/style/app.less";
export default function App() {
  return (
    <HashRouter>
      <div className="app-box">
        {/* 全局的一些组件 */}
        <Header />
        <section className="app-content">
          <RouterView />
        </section>
        <Footer />
      </div>
    </HashRouter>
  );
}
