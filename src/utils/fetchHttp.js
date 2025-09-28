/**
 * http([config])
 *  + url 请求地址
 *  + method 请求方式[GET,DELETE,HEAD,OPTIONS,POST,PUT,PATCH]
 *  + credentials 携带资源凭证 [includes,same-origin,omit]
 *  + headers 自定义的请求头信息[格式必须是纯粹对象]
 *  + body 请求主体信息 [只针对于POST系列请求，根据当前服务器要求，如果用户传递的是一个纯粹对象，我们需要把其变为urlencoded格式字符串(设定请求头中的Content-Type)]
 *  + params 设定问号传参信息[格式必须是纯粹对象，我们在内部把其拼接到url的末尾]
 *  + responseType 预设服务器返回结果的读取方式 [json,text,arrayBuffer,blob]
 *  + signal 中断请求的信号
 * =================================================
 *  + http.get/head/delete/options(url,config) 预先指定了配置项中的url、method
 *  + http.post/put/patch(url,body,config) 预先指定了配置项中的url、method、body
 */

import _ from "@/utils";
import { Toast } from "antd-mobile";
import { qs } from "qs";
console.log(_);
/** 核心方法 */
const http = function http(config) {
  config = Object.assign(
    {
      url: "",
      method: "GET",
      credentials: "includes",
      headers: null,
      body: null,
      params: null,
      responseType: "json",
      signal: null,
    },
    config
  );
  if (!config.url) throw new Error("Request url must be required !");
  if (!_.isPlainObject(config.headers)) config.headers = {};
  if (config.params !== null && !_.isPlainObject(config.params))
    config.params = null;
  let {
    url,
    method,
    credentials,
    headers,
    body,
    params,
    responseType,
    signal,
  } = config;
  //   处理问号传参
  if (params) {
    url += `${url.includes("?") ? "&" : "?"}${qs.stringify(params)}`;
  }
  if (_.isPlainObject(body)) {
    body = qs.stringify(body);
    /**
     * Content-Type常用类型：
     * ‌ + text/html‌：HTML格式
     * ‌ + text/plain‌：纯文本 ‌
     *  ‌+ text/xml‌：XML格式
     *  + ‌application/json‌：JSON格式（现代Web开发常用）
     *  + ‌application/x-www-form-urlencoded‌：表单数据（键值对形式）
     *  + ‌multipart/form-data‌：文件上传（支持二进制与文本混合）
     *  + ‌application/xml‌：XML格式数据
     *  + ‌application/octet-stream‌：二进制流（如文件下载）
     *  + ‌application/pdf‌：PDF文档
     *  + ‌application/javascript‌：JavaScript代码
     *  + ‌image/gif‌：GIF图片
     *  + ‌image/png‌：PNG图片 ‌
     *  + ‌image/jpeg‌：JPG图片
     */
    headers["Content-Type"] = "application/x-www-form-urlencoded"; // 表单数据（键值对形式）
  }
  //   类似axios中的请求拦截处理：每一次请求，传递给服务器的相同信息可以在此处理[例如：token]
  // 处理Token
  let token = _.storage.get("accessToken"),
    safeList = [];
  if (token) {
    let reg = /\/api(\/[^?#]+)/,
      [, $1] = reg.exec(url) || [];
    let isSafe = safeList.some((item) => {
      return $1 === item;
    });
    if (isSafe) headers["Authorization"] = "Bearer " + token;
  }
  //   发送请求
  method = method.toUpperCase();
  config = {
    method,
    credentials,
    headers,
    cache: "no-cache",
    signal,
  };
  if (/^(POST|PUT|PATCH)$/i.test(method) && body) config.body = body;
  return fetch(url, config)
    .then((response) => {
      // 成功处理
      let { status, statusText } = response;
      if (/^(2|3)\d(2)$/.test(status)) {
        let result;
        // json,text,arrayBuffer,blob
        switch (responseType) {
          case "text":
            result = response.text();
            break;
          case "arraybuffer":
            result = response.arrayBuffer();
            break;
          case "blob":
            result = response.blob();
            break;
          default:
            result = response.json();
            break;
        }
        return result;
      }
      return Promise.reject({
        code: -100,
        status,
        statusText,
      });
    })
    .catch((reason) => {
      // 错误处理
      if (reason && typeof reason === "object") {
        let { code, status } = reason;
        if (code === -100) {
          switch (+status) {
            case 400:
              Toast.show({
                icon: "fail",
                content: "请求参数错误~",
              });
              break;
            case 401:
              Toast.show({
                icon: "fail",
                content: "请求未授权~",
              });
              break;
            case 403:
              Toast.show({
                icon: "fail",
                content: "请求被禁止~",
              });
              break;
            case 500:
              Toast.show({
                icon: "fail",
                content: "服务器发生错误~",
              });
              break;

            default:
              break;
          }
        } else if (code === 20) {
          Toast.show({
            icon: "fail",
            content: "请求被中断啦~",
          });
        } else {
          Toast.show({
            icon: "fail",
            content: "当前网络繁忙,请稍后再试~",
          });
        }
      } else {
        Toast.show({
          icon: "fail",
          content: "当前网络繁忙,请稍后再试~",
        });
      }
      return Promise.reject(reason);
    });
};

/** 快捷方法 */
["GET", "DELETE", "HEAD", "OPTIONS"].forEach((method) => {
  http[method.toLowerCase()] = function (url, config) {
    if (!_.isPlainObject(config)) config = {};
    config["url"] = url;
    config["method"] = method;
    return http(config);
  };
});
[("POST", "PUT", "PATCH")].forEach((method) => {
  http[method.toLowerCase()] = function (url, body, config) {
    if (!_.isPlainObject(config)) config = {};
    config["url"] = url;
    config["method"] = method;
    config["body"] = body;
    return http(config);
  };
});

//   请求中断
// const control = new AbortController();
// http.length("api/list", {
//   params: {
//     pageIndex: 1,
//     pageSize: 10,
//   },
// signal: control.signal
// });
// control.abort() 立即中断请求
// http({
//   url: "api/list",
//   method: "GET",
//   params: {
//     pageIndex: 1,
//     pageSize: 10,
//   },
// });
export default http;
