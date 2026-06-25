'use strict';
// 创建db对象
const db = uniCloud.database();

// 获取`tt_users`集合的引用
const usersCollection = db.collection('tt_users');

let arr = [
  "https://mp-105a9ff5-2971-4ac1-982f-bbf78b5e8229.cdn.bspapp.com/users/1@1x.png",
  "https://mp-105a9ff5-2971-4ac1-982f-bbf78b5e8229.cdn.bspapp.com/users/2@1x.png",
  "https://mp-105a9ff5-2971-4ac1-982f-bbf78b5e8229.cdn.bspapp.com/users/3@1x.png",
  "https://mp-105a9ff5-2971-4ac1-982f-bbf78b5e8229.cdn.bspapp.com/users/4@1x.png",
  "https://mp-105a9ff5-2971-4ac1-982f-bbf78b5e8229.cdn.bspapp.com/users/5@1x.png",
  "https://mp-105a9ff5-2971-4ac1-982f-bbf78b5e8229.cdn.bspapp.com/users/6@1x.png"
]

exports.main = async (event, context) => {
	//event为客户端上传的参数
	console.log('event : ', event)
	let {
	    user,
	    account,
	    password
	} = event;
	
	if (user && account && password) {
	    // 添加用户
	
	    let createAt = new Date().getTime()
	    let index = Math.floor(Math.random() * arr.length)
	
	    let imgUrl = arr[index]; // 随机用户头像
		
		// 检测一下数据表是否已经存在当前邮箱
		// 查询
		let users = await usersCollection.where({
		    account: account
		}).get()
		console.log(users);
		if (users.data.length == 0) {
		    // 添加
		    let result = await usersCollection.add({
		    user,
		    account,
		    password,
		    createAt,
		    imgUrl
		    })
		    return {
		    code: 200,
		    msg: "注册成功"
		    };
		} else {
		    return {
		    msg: `${account} 该账号已存在。`,
		    code: 1
		    }
		}
		} else {
		    return {
		    msg: "缺少参数"
		    }
		}
};
