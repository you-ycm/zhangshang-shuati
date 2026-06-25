<template>
<view class="examlist">
    <!-- 我的考试 -->
    <view class="title">历史考试</view>
    <view class="list">
    <view class="box" v-for="item in arr":key="item._id">
	<navigator :url="'/pages/result/result?_id=${item._id}'">
    <view class="p">试卷: {{item.name}}</view>
    <view class="p p-2">用户: {{item.time}}</view>
    <view class="p">分数: <text class="t">{{item.score}}</text></view>
    <view class="p p-2">日期: {{item.datetime}}</view>
	</navigator>
    </view>
    </view>

</view>
</template>

<script>
	export default {
	    data() {
	    return {
	    arr: [{
	    "_id": "1",
	    "name": "HTMLCSS",
	    "time": "00:00:00",
	    "score": 100,
	    "datetime": "2025-11-07"
	    },{
	    "_id": "2",
	    "name": "JavaScript",
	    "time": "00:00:00",
	    "score": 100,
	    "datetime": "2025-11-07"
	    }]
	    }
	},
}
</script>

<style lang="scss">
@import "../../static/scss/variable.scss";
.examlist {
    padding: $padd;
}
.list {
    .box {
    margin-top: 20rpx;
    padding: 20rpx;
    border: 1px solid #f0f0f0;
    box-shadow: 0px 2px 2px #ccc;
    
    .p {
    padding-bottom: 10rpx;
    }
    .p-2 {
    font-size: 28rpx;
    color: #666;
    }
    .t {
    font-size: 50rpx;
    }
	}
}
</style>
