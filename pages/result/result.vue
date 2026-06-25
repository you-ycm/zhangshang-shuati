<template>
<view class="result">
    <!-- 考试成绩 -->
    <view class="title">考试成绩</view>
    <view class="result-header">
    {{obj.paper}}成绩
    </view>
	<view class="result-main">
	    <view class="p">账号: {{obj.account}}</view>
	    <view class="p">用户名: {{obj.user}}</view>
	    <view class="p">分数: {{obj.score}}</view>
	    <view class="p">答对: <text style="color: green;">{{right}}</text></view>
	    <view class="p">答错: <text style="color: red;">{{wrong}}</text></view>
	    <view class="p">结果: {{obj.isPass}}</view>
	    <!-- <view class="p">用时: 00:00:00</view> -->
	</view>
	        <view class="result-paper">
	            <view v-for="(item,index) in obj.topics" :key="index">
	                <view class="swiper-item">
	                    <!-- 选择题 -->
	                    <view class="box" v-if="item.type == 'a'">
	                        <!-- <view class="tit">选择题</view> -->
	                        <view class="q">{{index + 1}}.{{item.question}}</view>
	                        <view class="option">
	                            <view v-for="opt in 
	                            item.options" :key="opt._id" :class="['text',opt.checked ?(item.myAnswer != item.answer ?'wrong':'active'):'']">
	                                {{opt.text}}
	                            </view>
	                        </view>
	                        <view class="your">你的答案: {{item.myAnswer}} </view>
	                        <view class="right">正确答案: {{item.answer}} </view>
	                    </view>
	                    <!-- 判断题 -->
	                    <view class="box" v-if="item.type == 'b'">
	                        <!-- <view class="tit">判断题</view> -->
	                        <view class="q">{{index + 1}}.{{item.question}}</view>
	                        <view class="option">
	                            <view v-for="opt in item.options" :key="opt._id"
	                                :class="['text',opt.checked ?(item.myAnswer != item.answer ?'wrong':'active'):'']">
	                                {{opt.text}}
	                            </view>
	                        </view>
	                        <view class="your">你的答案: {{item.myAnswer}} </view>
	                        <view class="right">正确答案: {{item.answer}} </view>
	                    </view>
	                    <!-- 填空题 -->
	                    <view class="box" v-if="item.type == 'c'">
	                        <!-- <view class="tit">填空题</view> -->
	                        <view class="q">{{index + 1}}.{{item.question}}</view>
	                        <view class="inpbox">
	                            <input disabled="false" class="inp" v-model="item.myAnswer" type="text" placeholder="请输入" />
	                        </view>
	                        <view class="your">你的答案: {{item.myAnswer}} </view>
	                        <view class="right">正确答案: {{item.answer}} </view>
	                    </view>
	                    <!-- 简单题 -->
	                    <view class="box" v-if="item.type == 'd'">
	                        <!-- <view class="tit">简答题</view> -->
	                        <view class="q">{{index + 1}}.{{item.question}}</view>
	                        <view class="inpbox">
	                            <textarea disabled="false" v-model="item.myAnswer" class="textarea" placeholder="请输入你的理解"
	                                id="" cols="30" rows="10"></textarea>
	                        </view>
	                        <view class="your">你的答案: {{item.myAnswer}} </view>
	                        <view class="right">正确答案: </view>
	                        <view class="right">
	                            {{item.answer}}
	                        </view>
	                    </view>
	                </view>
	            </view>
	        </view>
</view>
</template>

<script>
	export default {
	    data() {
	    return {
			right: 0,
			wrong: 0,
	    obj: { /// 记录考试成绩
	    account: "zhangsan",
	    user: "张三",
	    score: 100,
	    isPass: "",
	    paper: "HTMLCSS",
	    topics: [
			{
			                        type: "a",
			                        question: "分段是哪个标签",
			                        options: [
			                            {_id: "1", text: "A.h2", checked:true},
			                            {_id: "2", text: "B.p", checked:false},
			                            {_id: "3", text: "C.div", checked:false},
			                            {_id: "4", text: "D.a", checked:false},
			                        ],
			                        done: false,
			                        myAnswer: "A",
			                        answer: "B",
			                    }, {
			                        type: "b",
			                        question: "超链接点击时一定会打开新的窗口",
			                        options: [
			                            {_id: "5", text:"对", checked:false},
			                            {_id: "6", text:"错", checked:true},
			                        ],
			                        done: false,
			                        myAnswer: "错",
			                        answer: "错",
			                    }, {
			                        type: "c",
			                        question: "#fff表示___色",
			                        done: false,
			                        myAnswer: "黑",
			                        answer: "黑",
			                    }, {
			                        type: "d",
			                        question: "html中div是什么标签",
			                        done: false,
			                        myAnswer: "div是HTML中最基础的块级容器标签",
			                        answer: "div是HTML中最基础的块级容器标签",
			                    }
		],
	    total: 0
	    },
	    }
	    },
	}
</script>

<style lang="scss">
@import "../../static/scss/variable.scss";
.result {
    padding: $padd;
}
.result-main {
    padding: 20rpx 0rpx;
    border-bottom: 2px solid $theme-color;
}

.result-header {
    text-align: center;
    padding: 20rpx 0;
}

    .result-paper {
        .box {
            padding: 20rpx;
            border-bottom: 2px dashed #f0f0f0;


            .tit {
                margin-bottom: 20rpx;
            }


            .q {
                font-weight: bold;
                font-size: 32rpx;
            }


            .your {
                margin-bottom: 12rpx;
            }


            .right {
                color: #1BA035;
            }


            .text {
                padding: 10rpx 30rpx;
                margin-bottom: 6rpx;
                margin-top: 6rpx;


                &.active {
                    color: #1BA035
                }


                &.wrong {
                    color: #FF0000
                }
            }


            .inpbox {
                margin-bottom: 10rpx;
                margin-top: 20rpx;


                .inp {
                    background-color: #fff;
                    border-bottom: 1px solid #ccc;
                    height: 90rpx;
                    padding: 0rpx 20rpx;
                    box-sizing: border-box;
                    width: 100%;
                }


                .textarea {
                    background-color: #f0f0f0;
                    width: 100%;
                    box-sizing: border-box;
                    padding: 20rpx;
                    border-radius: 10rpx;
                }
            }
        }
    }
</style>
