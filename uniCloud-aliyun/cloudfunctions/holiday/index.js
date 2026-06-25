'use strict';
// 创建db对象
const db = uniCloud.database();

// 获取`tt_holidays`集合的引用
const holidayCollection = db.collection('tt_holidays');

exports.main = async (event, context) => {
	//event为客户端上传的参数
	//console.log('event : ', event)
	const result = await holidayCollection.doc("699ed1c8189f86f4271652cf").get()
	//返回数据给客户端
	return result
};