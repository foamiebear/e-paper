<template>
    <div
        class="g-doc"
        :class="{ 'z-open': sideOpen }"
        :data-theme-mode="themeMode"
    >
        <aside class="g-sidebar">
            <appSide />
        </aside>
        <main class="g-main">
            <AppHeader />
            <Nuxt />
        </main>
        <!-- 移动端抽屉遮罩 -->
        <div class="g-mask" @click="sideOpen = false"></div>
        <!-- 全局提示（plugins/toast.js 触发） -->
        <appToast />
    </div>
</template>
<script>
export default {
    data() {
        return {
            sideOpen: false,
        }
    },
    computed: {
        themeMode() {
            return this.$store.getters.getThemeMode
        },
    },
    mounted() {
        // main 中 header 左侧控件调用：this.$nuxt.$emit('toggle-side')
        this.$nuxt.$on('toggle-side', () => {
            this.sideOpen = !this.sideOpen
        })
    },
    beforeDestroy() {
        this.$nuxt.$off('toggle-side')
    },
}
</script>
<style lang="scss" scoped>
// 文档骨架：纸面容器
.g-doc {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100vw;
    max-width: var(--d-width);
    height: 100vh;
    max-height: var(--d-height);
    margin: 0 auto;
    padding: var(--d-padding-size);
    background-color: var(--skin-doc);
    border-radius: var(--d-radius-size);
    box-shadow: var(--skin-shadow);

    // 桌面端下移留出呼吸位
    @media screen and (min-width: 980px) {
        position: relative;
        top: 15px;
    }

    // 侧栏
    .g-sidebar {
        width: 88px;
        height: 100%;
        margin-right: var(--d-padding-size);
        background: var(--skin-panel);
        border-radius: var(--d-padding-size);
        box-shadow: var(--skin-shadow);
        flex-shrink: 0;
        overflow: auto;

        // 移动端收为抽屉，头部控件触发 this.$nuxt.$emit('toggle-side')
        @media screen and (max-width: 560px) {
            position: fixed;
            top: 0;
            left: 0;
            z-index: 100;
            margin-right: 0;
            border-radius: 0 var(--d-radius-size) var(--d-radius-size) 0;
            transform: translateX(-110%);
            transition: transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
        }
    }

    // 主区
    .g-main {
        flex: 1;
        height: 100%;
        overflow: auto;
        background: var(--skin-panel);
        border-radius: var(--d-radius-size);
        box-shadow: var(--skin-shadow);
    }

    // 遮罩默认不可见
    .g-mask {
        display: none;
    }

    // 移动端抽屉态
    @media screen and (max-width: 560px) {
        padding: 0;
        border-radius: 0;

        .g-mask {
            display: block;
            position: fixed;
            inset: 0;
            z-index: 90;
            background: rgba(15, 23, 42, 0.35);
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.3s;
        }

        &.z-open {
            .g-sidebar {
                transform: translateX(0);
                box-shadow: 24px 0 48px rgba(15, 23, 42, 0.18);
            }

            .g-mask {
                opacity: 1;
                pointer-events: auto;
            }
        }
    }
}
</style>
