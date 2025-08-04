package com.nantestone.util;

// 定义用户常量类, 用于存储当前登录用户信息
public class UserConstants {

    // 使用ThreadLocal存储当前线程的用户名, 保证线程安全
    //ThreadLocal为每个线程提供独立的变量副本
    private static final ThreadLocal<String> currentUsername = new ThreadLocal<>();

    //  私有构造方法防止实例化
    private UserConstants(){}

    // 设置当前登录用户名
    public static void setCurrentUsername(String username){
        // 将用户名设置到当前线程的ThreadLocal中
        currentUsername.set(username);
    }

    // 获取当前登录用户名
    public static String getCurrentUsername(){
        // on当前线程的ThreadLocal中获取用户名
        return currentUsername.get();
    }

    // 清除当前登录用户名(用于退出登录时)
    public static void clear(){
        // 移除当前线程的ThreadLocal中的用户名
        currentUsername.remove();
    }


}
