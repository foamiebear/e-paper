<template>
    <div>
        <Jumbotron />
        <Tabs v-model="sort" :tabs="sortTabs">
            <!-- 联系入口：占位 toast -->
            <a class="u-contact" @click.prevent="comingSoon">
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                >
                    <rect x="2.5" y="7" width="19" height="13" rx="2.5" />
                    <path d="M8 3l4 4 4-4" />
                </svg>
                <span>点击此处联系我！</span>
            </a>
        </Tabs>
        <Posts />
        <!-- ponytail: 演示数据；接入后端后传接口返回的 total 并联动列表渲染 -->
        <Pagination v-model="page" :total="36" :page-size="8" />
    </div>
</template>

<script>
import Jumbotron from '@/components/home/Jumbotron.vue'
import Tabs from '@/components/home/Tabs.vue'
import Posts from '@/components/home/Posts.vue'
import Pagination from '@/components/home/Pagination.vue'

export default {
    name: 'homePage',
    components: {
        Jumbotron,
        Tabs,
        Posts,
        Pagination,
    },
    data() {
        return {
            // 列表排序：tabs 选中项，接入后端后作为列表接口的排序参数
            sort: 'new',
            sortTabs: [
                { label: '最新文章', value: 'new' },
                { label: '热门文章', value: 'hot' },
                { label: '评论最多', value: 'comments' },
                { label: '点赞最多', value: 'likes' },
            ],
            page: 1,
        }
    },
    methods: {
        // 未上线功能提示开发中（与 appHeader 同款）
        comingSoon() {
            this.$toast('功能正在开发中，敬请期待', 'info')
        },
    },
}
</script>

<style lang="scss" scoped>
// tabs 右侧联系入口（slot 内容，样式在本组件作用域内生效）
.u-contact {
    display: flex;
    align-items: center;
    gap: 5px;
    cursor: pointer;

    svg {
        width: 17px;
        height: 17px;
    }

    &:hover {
        text-decoration: underline;
    }
}
</style>
