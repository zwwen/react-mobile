// (() => {
//   const computed = () => {
//     const docEl = document.documentElement;
//     const deviceW = docEl.clientWidth;
//     const designW = 750;
//     let ratiol = (deviceW * 100) / designW;
//     docEl.style.fontSize = ratiol + "px";
//   };
//   computed();
//   window.addEventListener("resize", computed);
//   window.addEventListener("pageshow", (e) => {
//     if (e.persisted) {
//       computed();
//     }
//   });
// })();

// 根据设计稿给的750px宽度来设置1rem=75px
// 1. 设置viewport
// 2. 设置html的font-size
// 3. 设置body的font-size(可选)
// 4. 设置data-dpr属性(可选)
// 5. 提供rem2px和px2rem的转换函数(可选)
// 6. 监听窗口变化，重新计算rem(可选)
// 7. 解决页面从缓存中加载时rem计算不正确的问题(可选)
// 8. 设置body的font-size(可选)
// 9. 设置字体大小不随系统字体大小变化而变化(可选)
// 10. 设置viewport的width不随设备宽度变化而变化(可选)
// 11. 设置最大缩放比例和最小缩放比例(可选)
// 12. 设置用户不可缩放(可选)
// 13. 设置高清方案(可选)
(function () {
  var dpr, rem, scale;
  var docEl = document.documentElement;
  var fontEl = document.createElement("style");
  var metaEl = document.querySelector('meta[name="viewport"]');
  dpr = window.devicePixelRatio || 1;
  scale = 1 / dpr;
  rem = (docEl.clientWidth * dpr) / 10;
  // 设置viewport，进行缩放，达到高清效果
  metaEl.setAttribute(
    "content",
    "width=" +
      dpr * docEl.clientWidth +
      ",initial-scale=" +
      scale +
      ",maximum-scale=" +
      scale +
      ",minimum-scale=" +
      scale +
      ",user-scalable=no"
  );
  // 设置data-dpr属性，留作的css hack之用
  docEl.setAttribute("data-dpr", dpr);
  // 动态写入样式
  fontEl.innerHTML =
    "html{font-size:" +
    rem +
    "px!important;}body{font-size:" +
    12 * dpr +
    "px!important;}";
  docEl.firstElementChild.appendChild(fontEl);
  // 给js调用的，某一dpr下rem和px之间的转换函数
  window.rem2px = function (v) {
    v = parseFloat(v);
    return v * rem;
  };
  window.px2rem = function (v) {
    v = parseFloat(v);
    return v / rem;
  };
  // 监听窗口变化，重新计算rem
  window.addEventListener(
    "resize",
    function () {
      clearTimeout(window.__resizeTimeout__);
      window.__resizeTimeout__ = setTimeout(function () {
        rem = (docEl.clientWidth * dpr) / 10;
        fontEl.innerHTML =
          "html{font-size:" +
          rem +
          "px!important;}body{font-size:" +
          12 * dpr +
          "px!important;}";
      }, 300);
    },
    false
  );
  window.addEventListener(
    "pageshow",
    function (e) {
      if (e.persisted) {
        clearTimeout(window.__resizeTimeout__);
        window.__resizeTimeout__ = setTimeout(function () {
          rem = (docEl.clientWidth * dpr) / 10;
          fontEl.innerHTML =
            "html{font-size:" +
            rem +
            "px!important;}body{font-size:" +
            12 * dpr +
            "px!important;}";
        }, 300);
      }
    },
    false
  );
})();
