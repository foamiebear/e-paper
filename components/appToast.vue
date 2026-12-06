<template>
    <!-- 全局提示：fixed 顶居中，点击可提前关闭；tag="div" 使 toast 成为 flex 直接子项，gap 才生效 -->
    <transition-group tag="div" class="m-toast" name="toast">
        <div
            v-for="item in items"
            :key="item.id"
            class="u-toast"
            :class="'t-' + item.type"
            @click="remove(item.id)"
        >
            <p class="u-text">{{ item.text }}</p>
        </div>
    </transition-group>
</template>

<script>
const DURATION = 3000

export default {
    name: 'appToast',
    data() {
        return {
            items: [],
            seed: 0,
        }
    },
    mounted() {
        this.$nuxt.$on('toast', this.push)
    },
    beforeDestroy() {
        this.$nuxt.$off('toast', this.push)
        this.items.forEach((it) => clearTimeout(it.timer))
    },
    methods: {
        // ponytail: 定时器挂在 item 上随项销毁；无队列上限，站点内低频提示够用，
        // 若将来要突发批量提示再加 max 队列
        push({ text, type = 'info' }) {
            const id = ++this.seed
            const item = { id, text, type, timer: null }
            item.timer = setTimeout(() => this.remove(id), DURATION)
            this.items.push(item)
        },
        remove(id) {
            const i = this.items.findIndex((it) => it.id === id)
            if (i > -1) {
                clearTimeout(this.items[i].timer)
                this.items.splice(i, 1)
            }
        },
    },
}
</script>

<style lang="scss" scoped>
.m-toast {
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 120; // 高于移动端抽屉(100)与遮罩(90)
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 18px;
    width: min(340px, calc(100vw - 32px));
    pointer-events: none;
}

.u-toast {
    position: relative;
    pointer-events: auto;
    width: 100%;
    min-height: 52px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px 20px;
    border-radius: 12px;
    background: var(--skin-panel);
    box-shadow: inset 0 -3px 10px var(--tint, transparent),
        4px 4px 12px var(--skin-lo), -4px -4px 12px var(--skin-hi);
    cursor: pointer;

    // 四种类型色：文字同色，面板底部淡淡染一层同色调
    &.t-info {
        --tone: var(--skin-accent);
        --tint: rgba(59, 130, 246, 0.12);
    }

    &.t-warning {
        --tone: #f59e0b;
        --tint: rgba(245, 158, 11, 0.14);
    }

    &.t-success {
        --tone: #22c55e;
        --tint: rgba(34, 197, 94, 0.14);
    }

    &.t-error {
        --tone: #ef4444;
        --tint: rgba(239, 68, 68, 0.14);
    }

    .u-text {
        margin: 0;
        font-size: 14px;
        font-weight: 600;
        color: var(--tone, var(--skin-ink));
        text-align: center;
    }
}

// 进出场：下滑浮现 / 上滑退出，堆叠平滑位移
.toast-enter-active,
.toast-leave-active {
    transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.toast-enter,
.toast-leave-to {
    opacity: 0;
    transform: translateY(-16px) scale(0.96);
}

.toast-move {
    transition: transform 0.3s;
}
</style>
