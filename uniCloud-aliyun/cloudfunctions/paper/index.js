'use strict';
// 创建db对象
const db = uniCloud.database();

// 获取`tt_papers`集合的引用
const papersCollection = db.collection('tt_papers');

exports.main = async (event, context) => {
	let {
	    name
	} = event;
	if (name) {
	    // 获取导航分类
	    const result = await papersCollection.where({
	    name: name
	    }).get();
	
	    // 返回数据给客户端
	    return result
	} else {
	    return {
	    msg: "缺少参数",
	    code: -1
	    }
	}
};
