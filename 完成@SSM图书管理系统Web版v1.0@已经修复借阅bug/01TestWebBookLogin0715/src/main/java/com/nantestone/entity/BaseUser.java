package com.nantestone.entity;

public abstract class BaseUser {

    private Integer id;

    // 公共方法
    public abstract String getRole(); // 子类必须实现（如返回 "normal" 或 "admin"）

}
