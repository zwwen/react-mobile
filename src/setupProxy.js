const { createProxyMiddleware } = require("http-proxy-middleware");
module.exports = function (app) {
  app.use(
    "/jian", // 简书公共接口
    createProxyMiddleware({
      target: "https://www.jianshu.com/asimov",
      changeOrigin: true,
      ws: false,
      pathRewrite: { "^/jian": "" },
    })
  );
  app.use(
    "/zhi", // 知乎公共接口
    createProxyMiddleware({
      target: "https://news-at.zhihu.com/api/4",
      changeOrigin: true,
      ws: false,
      pathRewrite: { "^/zhi": "" },
    })
  );
  app.use(
    "/api", // 本地接口
    createProxyMiddleware({
      target: "http://127.0.0.1:9000",
      changeOrigin: true,
      ws: false,
      pathRewrite: { "^/api": "" },
    })
  );
};
