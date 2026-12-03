export const namespaced = true

export const state = () => ({
  message: '404 Not Found',
})

export const mutations = {
  setMessage(state, message) {
    state.message = message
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
}
