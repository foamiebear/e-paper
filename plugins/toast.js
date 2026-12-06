// 全局提示注入：任意组件内 this.$toast(text, type)
// type: 'info' | 'warning' | 'success' | 'error'
// 经 $nuxt 事件总线送入 components/appToast.vue 渲染（与 toggle-side 同一总线模式）
export default (context, inject) => {
    inject('toast', (text, type = 'info') => {
        // ponytail: 仅客户端、挂载后可用；SSR 阶段调用为 no-op
        if (process.client && window.$nuxt) {
            window.$nuxt.$emit('toast', { text, type })
        }
    })
}
