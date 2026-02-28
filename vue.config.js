const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  lintOnSave: false, // 关闭保存时的 ESLint 检查
  configureWebpack: {
    ignoreWarnings: [
      function(warning) {
        return warning.message.includes('ResizeObserver loop completed with undelivered notifications.');
      },
    ],
  },
    devServer: {
    client: {
      overlay: {
        // 关闭所有错误的overlay提示（也可精准过滤）
        errors: false,
        // 或仅关闭该特定错误（更精细）
        // runtimeErrors: (error) => !error.message.includes('ResizeObserver loop completed with undelivered notifications')
      }
    }
  }
})
