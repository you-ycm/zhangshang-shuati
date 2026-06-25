<template>
<view class="collect">
    <view class="title">收藏列表</view>
    <!-- 题目列表 -->
    <topic-item :data="arr"></topic-item>
</view>
</template>

<script>
	import TopicItem from '../../components/TopicItem/TopicItem'
	export default {
	    components: {
	    TopicItem
	    },
	    data() {
	    return {
	    arr: [{
	    question: "题目1",
	    name: "html",
	    text: "js是什么",
	    _id: 1
	    },{
	    question: "题目2",
	    text: "什么情况下出现变量声明提升",
	    _id: 2
	    },{
	    question: "题目3",
	    name: "vue",
	    text: "dom操作有哪些",
	    _id: 3
	    }]
		}
		}
	}
</script>

<style lang="scss">
@import "../../static/scss/variable.scss";
.collect {
    padding: $padd;
}
</style>