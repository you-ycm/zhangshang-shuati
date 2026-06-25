'use strict';
// 创建db对象
const db = uniCloud.database();

// 获取`tt_categories`集合的引用
const categoryCollection = db.collection('tt_categorys');

exports.main = async (event, context) => {
	//event为客户端上传的参数
	const result = await categoryCollection.get();
	
	//返回数据给客户端
	return result
};
