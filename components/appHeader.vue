<template>
    <header class="m-head">
        <!-- 汉堡按钮：移动端解锁侧栏抽屉（emit 由 layouts/default.vue 接收）；桌面端侧栏常显故隐藏 -->
        <button
            class="u-menu"
            data-title="侧栏"
            @click="$nuxt.$emit('toggle-side')"
        >
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
            >
                <rect x="3" y="5" width="18" height="14" rx="3" />
                <path d="M9 5v14" />
            </svg>
        </button>

        <!-- 页面导航：选中态跟随当前路由；未上线栏目用原生 a 阻止跳转 -->
        <nav class="nav">
            <template v-for="item in navItems">
                <nuxt-link
                    v-if="item.to === '/'"
                    :key="item.to"
                    to="/"
                    class="u-tab"
                    :class="{ 'z-sel': isActive(item) }"
                >
                    {{ item.title }}
                </nuxt-link>
                <a v-else :key="item.to" class="u-tab" @click.prevent="comingSoon">
                    {{ item.title }}
                </a>
            </template>
        </nav>
    </header>
</template>

<script>
export default {
    name: 'appHeader',
    data() {
        return {
            navItems: [
                { title: '首页', to: '/' },
                { title: '分类', to: '/category' },
                { title: '标签', to: '/tag' },
                { title: '专题', to: '/topic' },
                { title: '专栏', to: '/column' },
            ],
        }
    },
    methods: {
        // 与 appSide 同规则：前缀匹配带路径边界；首页 '/' 仅精确匹配
        isActive(item) {
            const path = this.$route.path
            if (item.to === '/') return path === '/'
            return path === item.to || path.startsWith(item.to + '/')
        },

        // 未上线栏目提示开发中
        comingSoon() {
            this.$toast('功能正在开发中，敬请期待', 'info')
        },
    },
}
</script>

<style lang="scss" scoped>
// 主区顶栏：sticky 吸附在 .g-main 滚动容器顶部
.m-head {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    height: 56px;
    padding: 0 16px;
    background: var(--skin-panel);
    border-bottom: 1px solid var(--skin-line);
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);

    // 汉堡按钮：拟物圆钮（与 appSide .u-btn 同配方，缩小版），仅移动端出现
    .u-menu {
        display: none;
        flex-shrink: 0;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: linear-gradient(145deg, var(--skin-btn-a), var(--skin-btn-b));
        box-shadow: 3px 3px 8px var(--skin-lo), -3px -3px 8px var(--skin-hi);
        color: var(--skin-ink-2);
        cursor: pointer;
        transition: transform 0.2s, color 0.2s, box-shadow 0.2s;

        svg {
            width: 19px;
            height: 19px;
        }

        &:hover {
            color: var(--skin-accent);
        }

        // 瞬时按压：凹面
        &:active {
            transform: scale(0.94);
            box-shadow: inset 2px 2px 5px var(--skin-lo),
                inset -2px -2px 5px var(--skin-hi);
        }

        &:focus-visible {
            outline: 2px solid var(--skin-accent);
            outline-offset: 2px;
        }

        @media screen and (max-width: 560px) {
            display: flex;
        }
    }

    // 标签导航：分段控件轨道，始终右对齐
    .nav {
        margin-left: auto;
        display: flex;
        align-items: center;
        gap: 4px;
        min-width: 0;
        padding: 4px;
        border-radius: 999px;
        background: var(--skin-btn-b);
        // ponytail: 极窄屏兜底横向滚动，正常宽度放得下不会触发
        overflow-x: auto;
        scrollbar-width: none;

        &::-webkit-scrollbar {
            display: none;
        }
    }

    .u-tab {
        flex-shrink: 0;
        padding: 6px 14px;
        border-radius: 999px;
        font-size: 14px;
        color: var(--skin-ink-2);
        white-space: nowrap;
        transition: color 0.2s, background 0.2s, box-shadow 0.2s;

        &:hover {
            color: var(--skin-ink);
        }

        &:focus-visible {
            outline: 2px solid var(--skin-accent);
            outline-offset: 2px;
        }

        // 选中：轨道上浮起的药丸
        &.z-sel {
            color: var(--skin-accent);
            background: var(--skin-panel);
            box-shadow: 0 2px 8px rgba(15, 23, 42, 0.1),
                0 1px 2px rgba(15, 23, 42, 0.06);
            font-weight: 600;
        }
    }

    @media screen and (max-width: 560px) {
        height: 50px;
        padding: 0 12px;
        gap: 8px;

        .nav {
            padding: 3px;
        }

        .u-tab {
            padding: 5px 10px;
            font-size: 13px;
        }
    }
}
</style>
