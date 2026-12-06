export const namespaced = true

export const state = () => ({
    message: '404 Not Found',
    // 主题：'' = 未设置 = 跟随系统；'light' / 'dark'。
    // SSR 端无 localStorage，仅在浏览器端读取（process.client 守卫）
    themeMode: process.client ? localStorage.getItem('theme-mode') || '' : '',

    // 主题三态循环顺序：'' = 未设置 = 跟随系统
    themeOrder: ['', 'light', 'dark'],
})

export const mutations = {
    setMessage(state, message) {
        state.message = message
    },
    // store 与 localStorage 一起修改；mode 先清洗，非 light/dark 一律视为空（仅浏览器端 UI 触发）
    setThemeMode(state, mode) {
        state.themeMode = state.themeOrder.includes(mode) && mode ? mode : ''
        state.themeMode
            ? localStorage.setItem('theme-mode', state.themeMode)
            : localStorage.removeItem('theme-mode')
    },
}

export const actions = {
    setMessage({ commit }, message) {
        commit('setMessage', message)
    },
}

export const getters = {
    getMessage(state) {
        return state.message
    },
    getThemeMode(state) {
        return state.themeMode
    },
    getThemeOrder(state) {
        return state.themeOrder
    },
}
