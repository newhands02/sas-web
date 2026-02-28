import http from '../config/http';
import { baseUrl } from '../config/env'
/**
 * 登陆
 */

export const login = data =>{};

/**
 * 退出
 */

export const signout = () => {};

/**
 * 获取用户信息
 */

export const getAdminInfo = () => {};

export function getAssetsList(params) {
	return http.post(baseUrl + '/query/assets', params);
}
export function getLaoesList(params) {
	return http.post(baseUrl + '/query/laoes', params);
}
export function getProfitsList(params) {
	return http.post(baseUrl + '/query/profits', params);
}
export function getAssetByCompanyKey(params) {
	return http.get(baseUrl + '/query/getAssetByCompanyKey', { params: params });
}
export function getLaoeByCompanyKey(params) {
	return http.get(baseUrl + '/query/getLaoeByCompanyKey', { params: params });
}
export function getProfitByCompanyKey(params) {
	return http.get(baseUrl + '/query/getProfitByCompanyKey', { params: params });
}
export function getResultByCompanyKey(params) {
	return http.post(baseUrl + '/query/getResultByCompanyKey', params);
}