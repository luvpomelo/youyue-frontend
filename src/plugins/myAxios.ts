// Set config defaults when creating the instance
//自定义实例默认值
import axios from "axios";

const isDev = process.env.NODE_ENV === 'development';

const myAxios = axios.create({
    baseURL: isDev ? 'http://localhost:8080/api' : 'http://115.190.116.146:8080/api'
});

myAxios.defaults.withCredentials = true; // 允许携带 cookie

// 拦截器
// 添加全局请求拦截器
myAxios.interceptors.request.use(function (config) {
    // 在发送请求之前做些什么
    // console.log("请求发送了",config)
    return config;
}, function (error) {
    // 对请求错误做些什么
    return Promise.reject(error);
});

// 添加全局响应拦截器
myAxios.interceptors.response.use(function (response) {
    // 对响应数据做点什么
    // console.log("响应收到了",response)
    // 未登录则跳转到登录页面
    if (response.data.code === 40100) {
        window.location.href = '/user/login';
    }
    return response.data;
}, function (error) {
    // 对响应错误做点什么
    return Promise.reject(error);
});

export default myAxios;
