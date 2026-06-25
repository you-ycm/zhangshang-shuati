<template>
    <!-- 个人中心 -->
    <view class="mine">
        <!-- 页面头部 -->
        <view class="mine-header">
            <view class="left">
                <image class="img" :src="imgUrl" mode="aspectFill" @error="onImageError"></image>
            </view>
            <view class="right">
				<view v-if="isLogined">
                <view class="user" style="font-size: 40rpx; font-weight: bold;">
                    {{user}}
                </view>
                <view class="acc" style="color: #999; font-size: 28rpx;">
                    {{account}}
                </view>
                <view class="date" style="color: #ccc; font-size: 24rpx;">
                    注册时间：{{datetime}}
                </view>
				</view>
				<view v-else>
				    <navigator url="/pages/login/login" style="display: block; padding:30rpx 0rpx;">点击登录</navigator>
				    </view>
            </view>
        </view>
        
        <!-- 列表选项 -->
        <view class="mine-list">
            <view class="ul">
				<navigator url="/pages/collect/collect">
                <view class="li" @click="handleClick('favorite')">
                    <text>我的收藏</text>
                    <text class="arrow">›</text>
                </view>
				</navigator>
                <view class="li" @click="handleClick('sign')">
                    <text>我的签到</text>
                    <text class="arrow">›</text>
                </view>
                <view class="li" @click="handleClick('edit')">
                    <text>编辑资料</text>
                    <text class="arrow">›</text>
                </view>
				<navigator url="/pages/examlist/examlist">
                <view class="li" @click="handleClick('exam')">
                    <text>我的考试</text>
                    <text class="arrow">›</text>
                </view>
				</navigator>
                <view class="li" @click="handleClick('contact')">
                    <text>联系我们</text>
                    <text class="arrow">›</text>
                </view>
                <view class="li" @click="handleClick('disclaimer')">
                    <text>免责声明</text>
                    <text class="arrow">›</text>
                </view>
                <view class="li" @click="clearCache">
                    <text>清除缓存</text>
                    <text class="arrow">›</text>
                </view>
                <view class="li" @click="logoutFn">
                    <text>退出登录</text>
                    <text class="arrow">›</text>
                </view>
            </view>
        </view>
    </view>
</template>

<script>
    export default {
        data() {
            return {
                user: "",  // ← 已修改
                account: "",
                datetime: "",
				isLogined: false,
                // 直接用控制台复制的 HTTPS 地址（替换成你自己的）
                imgUrl: "https://mp-3fcea92b-764e-4793-894a-c836156b6f79.cdn.bspapp.com/users/1@1x.png"
            };
        },
        methods: {
            // 获取用户信息
            getUserInfoFn() {
            let info = uni.getStorageSync("INFO")
            // console.log(info);
            if (info) {
            this.isLogined = true; // true 表示登录
            this.account = info.account;
            this.user = info.user;
            this.imgUrl = info.imgUrl;
            const date = new Date();
            date.setTime(info.createAt);
            let d = date.toLocaleDateString();
            let t = date.toLocaleTimeString();
            this.datetime = d + " " + t;
            }
            },
			
			// 退出 删除本地储存
			logoutFn() { //函数作用域1
			    let that = this;
			    uni.showModal({
			    title: "提示",
			    content: "您要退出登录吗",
			    success() { //函数作用域2
				that.isLogined = false;
			    uni.removeStorageSync("INFO"); // 本地存储的用户信息
			    that.user = ""
			    that.imgUrl =
			    "https://mp-105a9ff5-2971-4ac1-982f-bbf78b5e8229.cdn.bspapp.com/users/i-mine.png"
			    that.datetime = ""
			    that.account = "";
			    }
			    })
			}
			
			},
            onLoad() {
            this.getUserInfoFn()
            },
            onShow() {
            this.getUserInfoFn()
            }
        
    }
</script>

<style lang="scss">
    @import "../../static/scss/variable.scss";

    .mine {
        padding: $padd;
        background-color: #f5f5f5;
        min-height: 100vh;
    }

    // 页面头部样式
    .mine-header {
        width: 100%;
        display: flex;
        background-color: #fff;
        padding: 40rpx 30rpx;
        border-radius: 20rpx;
        margin-bottom: 20rpx;

        .left {
            width: 140rpx;
            height: 140rpx;
            background-color: #e0e0e0;
            border-radius: 50%;
            overflow: hidden;
            flex-shrink: 0;

            .img {
                width: 100%;
                height: 100%;
            }
        }

        .right {
            margin-left: 30rpx;
            display: flex;
            flex-direction: column;
            justify-content: center;

            .user {
                margin-bottom: 8rpx;
            }
            
            .acc {
                margin-bottom: 8rpx;
            }
        }
    }

    // 列表样式
    .mine-list {
        .ul {
            background-color: #fff;
            border-radius: 20rpx;
            overflow: hidden;

            .li {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 28rpx 30rpx;
                border-bottom: 1px solid #f0f0f0;
                color: #333;
                font-size: 30rpx;
                
                &:active {
                    background-color: #f9f9f9;
                }
                
                &:last-child {
                    border-bottom: none;
                }
                
                .arrow {
                    color: #ccc;
                    font-size: 36rpx;
                }
            }
        }
    }
</style>