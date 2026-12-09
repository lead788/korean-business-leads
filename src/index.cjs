'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	searchMarketingBusinesses: { path: "/rest/biz_search_marketing", method: "POST" },
	searchMobileBusinesses: { path: "/rest/biz_search_mobile", method: "POST" },
	searchEmailBusinesses: { path: "/rest/biz_search_email", method: "POST" },
};

/** 마케팅 채널 사업자 검색 */
function searchMarketingBusinesses(input, options) {
	return request(OPS.searchMarketingBusinesses, input, options);
}

/** 휴대폰 번호 보유 사업자 검색 */
function searchMobileBusinesses(input, options) {
	return request(OPS.searchMobileBusinesses, input, options);
}

/** 이메일 보유 사업자 검색 */
function searchEmailBusinesses(input, options) {
	return request(OPS.searchEmailBusinesses, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		searchMarketingBusinesses: bind(searchMarketingBusinesses),
		searchMobileBusinesses: bind(searchMobileBusinesses),
		searchEmailBusinesses: bind(searchEmailBusinesses),
	};
}

module.exports = searchMarketingBusinesses;
module.exports.default = searchMarketingBusinesses;
Object.assign(module.exports, { searchMarketingBusinesses, searchMobileBusinesses, searchEmailBusinesses, createClient, ApickError });
