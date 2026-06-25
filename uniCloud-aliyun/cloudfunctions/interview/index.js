'use strict';

// 创建db对象
const db = uniCloud.database();

// 获取`tt_interviews`集合的引用
const interviewCollection = db.collection('tt_interviews');

exports.main = async (event, context) => {
	//event为客户端上传的参数
	console.log('event : ', event)
	let {
	    text
	} = event;
	if (text) {
	    // 调用云数据库的查询方法并返回查询结果
	    const result = await interviewCollection.where({
	    text: text
	    }).get()
	    // 把查询结果返回给客户端
	    return result;
	} else {
	    return {
	    msg: "缺少参数"
	    }
	}
	
};
