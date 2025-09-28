# 基于 React 的移动端 web 项目技术栈：

    |- react@18、react-dom@18
    |- redux、react-redux、redux-logger、redux-promise
    |- react-router-dom@6
    |- antd-mobile、antd-mobile-icons
    |- styled-components
    |- less、less-loader@8
    |- fastclick、lib-flexible、postcss-pxtorem
    |- cross-env、http-proxy-middleware

# 安装脚手架：npm i create-react-app -g

# 检查安装情况：create-react-app --version

# 创建项目：npx create-react-app 项目名称 [项目名称要遵循 npm 包的命名规范：数字、小写字母、下划线_]

# 默认会安装：react、react-dom、react-scripts、web-vitals

# 默认创建的配置项需要定制化处理时，需要使用命令暴露出来，这个操作是不可逆的：npm run eject 此时项目根目录下面就会多出两个文件夹`config`和`scripts`。

# 移除 sass sass-loader，安装 less less-loader@8 然后在 `webpack.config.js` 中修改 sass 的配置为 less

# 配置`src`目录的别名："@": paths.appSrc

# 修改本地服务的域名和端口号：npm i cross-env "start": "cross-env HOST=127.0.0.1 PORT=8080 node scripts/start.js",

# 处理跨域问题：安装代理中间件：npm i http-proxy-middleware@2.0.6，在 src 目录下新建`setupProxy.js`并进行配置

# 配置移动端`REM`响应式布局方案：npm i lib-flexible postcss-pxtorem

    - lib-flexible 用来设置rem和px的换算比例的
      -- 根据设备宽度变化自动计算
      -- html.style.fontSize = 设备宽度/10 + 'px'
      -- 在750设计稿中：1rem = 75px
      -- 在375设计稿中：1rem = 37.5px
    - postcss-pxtorem 用来把我们在项目中根据设计稿量出来写的px尺寸按照当时的换算比例 自动转换rem单位
      -- 假设设计稿还是750的，我们测出来多少尺寸，我们写样式的时候，就写多少尺寸，并且不需要手动转换为REM「我们在webpack中，针对            postcss-pxtorem做配置，让插件帮我们自动转换」
       const px2rem = require('postcss-pxtorem');
       px2rem({
         rootValue: 75, // 基于lib-flexible,750设计稿,就会设置为1REM=75PX；此时在webpack编译的时候，我们也需要让px2rem插件，按照1REM=75PX，把我们测出来的并且编写的PX样式，自动转换为REM；
         propList: ['*'] // 对所有文件中的样式都生效{AntdMobile组件库中的样式}
       })
      -- 在入口中，我们导入lib-flexible，确保在不同的设备上，可以等比例的对REM的换算比例进行缩放！！
      -- 手动设置：设备宽度超过750PX后，不再继续放大！！

# 配置路由管理 router

# 配置公共状态管理 store

# 常用的项目中需要安装的依赖：

    |- prop-types 用来处理属性规则校验的
    |- styled-components 用来处理样式私有化的[推荐]
    |- axios 用来处理网络请求的
    |- qs 用来处理网络请求的参数序列化的
    |- blueimp-md5 用来处理敏感数据加密的
    |- echarts 用来处理图表的
    |- antd-mobile 蚂蚁的移动端组件库
    |- antd-mobile-icons 蚂蚁的移动端组件库图标
    |- @reduxjs/toolkit 用来处理状态的
    |- redux 用于处理状态的
    |- react-redux 用于处理状态的
    |- redux-logger redux中间件 用于控制台输出状态日志信息
    |- redux-promise redux中间件 用于异步派发处理状态的
    |- redux-thunk redux中间件 用于异步派发处理状态的
    |- react-router-dom 用来处理前端路由规则的
    |- fastclick 用来处理移动端点击事件延迟300ms的
    |- lib-flexible 用来处理移动端适配的
    |- postcss-pxtorem 用来处理移动端px单位转换rem的
    |- less 用来使用less
    |- less-loader 用来处理less的
    |- cross-env 用来设置环境变量的
    |- http-proxy-middleware 用来设置服务代理的

# 项目目录：

    |- node_modules
    |- config
        |- jest
        |- webpack
        |- env.js
        |- getHttpsConfig.js
        |- modules.js
        |- paths.js 打包时需要的路径配置
        |- webpack.config.js 默认的webpack打包配置
        |- webpackDevServer.config.js 开发服务webpack-dev-server的配置
    |- scripts 执行打包命令的配置
        |- build.js
        |- start.js
        |- test.js
    |- src 编写代码的源文件目录
        |- api 接口信息
        |- assets 静态资源
            |- font 字体库
            |- image 图片资源
        |- components 公共业务组件
        |- router 路由管理
            |- index.js 路由组件
            |- routes.js 路由配置
        |- store 公共状态管理
            |- actions 管理action行为对象
            |- actions 管理reducers
            |- action-types.js 统一action常量管理
            |- index.js 导出的公共状态容器
        |- style 样式管理
        |- utils 公共工具
            |- fetchHttp.js 基于浏览器的Fetch Api 封装的网络请求函数
            |- http.js 基于Axios 封装的网络请求函数
            |- index.js 常用的工具函数
        |- views 页面组件
        |- index.js 打包入口文件
        |- App.jsx 根组件
        |- setupProxy.js 跨域代理配置文件
    |- public
        |- index.html
    |- package.json
    |- README.md
