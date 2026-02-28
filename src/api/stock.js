import http from '../config/http';
import { baseUrl } from '../config/env'

export function fetchResultList(params) {
  return http.get(baseUrl + '/stock/getResultList', { params: params });
}
//更新全部报表
export function updateAllReports() {
  return http.get(baseUrl + '/stock/updateAll');
}
//更新全部价格
export function updateAllPrices() {
  return http.get(baseUrl + '/query/updateAllPrice');
}
//更新单个报表
export function updateSingleReport(params) {
  return http.get(baseUrl + '/stock/updateByCode', { params: params });
}