<template>
    <!-- 分页：上一页 / 页码组 / 下一页 -->
    <!-- ponytail: 页码全量渲染；页数极多时再改为省略号窗口折叠 -->
    <nav v-if="totalPage > 1" class="m-pagination" aria-label="分页">
        <button
            type="button"
            class="u-btn"
            aria-label="上一页"
            :disabled="current === 1"
            @click="go(current - 1)"
        >
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
            >
                <path d="M15 6l-6 6 6 6" />
            </svg>
        </button>
        <button
            v-for="p in totalPage"
            :key="p"
            type="button"
            class="u-btn u-num"
            :class="{ 'z-sel': p === current }"
            @click="go(p)"
        >
            {{ p }}
        </button>
        <button
            type="button"
            class="u-btn"
            aria-label="下一页"
            :disabled="current === totalPage"
            @click="go(current + 1)"
        >
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
            >
                <path d="M9 6l6 6-6 6" />
            </svg>
        </button>
    </nav>
</template>

<script>
export default {
    name: 'Pagination',
    // v-model：current 承载当前页码
    model: { prop: 'current', event: 'change' },
    props: {
        total: { type: Number, default: 0 },
        pageSize: { type: Number, default: 8 },
        current: { type: Number, default: 1 },
    },
    computed: {
        totalPage() {
            return Math.max(1, Math.ceil(this.total / this.pageSize))
        },
    },
    methods: {
        go(page) {
            if (page < 1 || page > this.totalPage || page === this.current) return
            this.$emit('change', page)
        },
    },
}
</script>

<style lang="scss" scoped>
.m-pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    padding: 24px 15px 30px;

    .u-btn {
        display: flex;
        justify-content: center;
        align-items: center;
        min-width: 34px;
        height: 34px;
        padding: 0 10px;
        border-radius: 8px;
        // 与全局拟物钮同配方
        background: linear-gradient(145deg, var(--skin-btn-a), var(--skin-btn-b));
        box-shadow: 3px 3px 8px var(--skin-lo), -3px -3px 8px var(--skin-hi);
        color: var(--skin-ink-2);
        font-size: 13px;
        transition: color 0.2s, box-shadow 0.2s;

        svg {
            width: 16px;
            height: 16px;
        }

        &:hover:not(:disabled) {
            color: var(--skin-accent);
        }

        &:disabled {
            opacity: 0.45;
            cursor: not-allowed;
        }

        &:focus-visible {
            outline: 2px solid var(--skin-accent);
            outline-offset: 2px;
        }

        // 当前页：凹面选中态
        &.z-sel {
            font-weight: 600;
            color: var(--skin-accent);
            box-shadow: inset 2px 2px 5px var(--skin-lo),
                inset -2px -2px 5px var(--skin-hi);
        }
    }
}
</style>
