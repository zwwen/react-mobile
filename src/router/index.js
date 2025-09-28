import React, { Suspense } from "react";
import {
  Routes,
  Route,
  useNavigate,
  useLocation,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { Mask, DotLoading } from "antd-mobile";
import routes from "./routes";

const Loading = () => {
  return (
    <Mask visible={true} opacity="thin" color="white">
      <DotLoading color="primary" />
    </Mask>
  );
};
const Element = (props) => {
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();
  const [search] = useSearchParams();
  const { component: Component, meta } = props;
  document.title = meta?.title || "React Mobile";
  return (
    <Component
      navigate={navigate}
      location={location}
      params={params}
      query={search}
      meta={meta}
    />
  );
};
function createRoute(routes) {
  return (
    <>
      {routes.map((route, index) => {
        const { path, children } = route;
        return (
          <Route key={index} path={path} element={<Element {...route} />}>
            {/* 基于递归实现子路由 */}
            {Array.isArray(children) ? createRoute(children) : null}
          </Route>
        );
      })}
    </>
  );
}
export default function RouterView() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>{createRoute(routes)}</Routes>
    </Suspense>
  );
}
