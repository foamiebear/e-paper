<template>
    <!-- 列表排序 tabs：左侧标签组，右侧扩展位（slot） -->
    <div class="m-tabs">
        <nav class="nav">
            <button
                v-for="tab in tabs"
                :key="tab.value"
                type="button"
                class="u-tab"
                :class="{ 'z-sel': tab.value === value }"
                @click="$emit('change', tab.value)"
            >
                {{ tab.label }}
            </button>
        </nav>
        <div class="extra">
            <slot />
        </div>
    </div>
</template>

<script>
export default {
    name: 'Tabs',
    // v-model：value 承载当前选中项
    model: { prop: 'value', event: 'change' },
    props: {
        // [{ label, value }]
        tabs: { type: Array, default: () => [] },
        value: { type: [String, Number], default: '' },
    },
}
</script>

<style lang="scss" scoped>
.m-tabs {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 0 15px;
    background: var(--skin-panel);
    border-bottom: 1px solid var(--skin-line);

    .nav {
        display: flex;
        align-items: center;
        gap: 24px;
    }

    .u-tab {
        position: relative;
        padding: 12px 0;
        font-size: 14px;
        color: var(--skin-ink-2);
        white-space: nowrap;
        transition: color 0.2s;

        &:hover {
            color: var(--skin-accent);
        }

        &:focus-visible {
            outline: 2px solid var(--skin-accent);
            outline-offset: 2px;
        }

        // 选中：文字强调 + 底部指示线压住分隔线
        &.z-sel {
            color: var(--skin-accent);
            font-weight: 600;

            &::after {
                content: '';
                position: absolute;
                left: 0;
                right: 0;
                bottom: -1px;
                height: 2px;
                border-radius: 1px;
                background: var(--skin-accent);
            }
        }
    }

    .extra {
        display: flex;
        align-items: center;
        min-width: 0;
        font-size: 14px;
        color: var(--skin-accent);
    }
}
</style>
