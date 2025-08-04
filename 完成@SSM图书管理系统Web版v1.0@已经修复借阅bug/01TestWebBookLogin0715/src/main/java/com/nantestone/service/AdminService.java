package com.nantestone.service;

import com.nantestone.entity.Admin;
import com.nantestone.util.PageResult;

public interface AdminService {
    /**
     * 查詢所有用戶，分頁顯示
     * @param pageNo 开始的索引
     * @param pageSize 一次显示多少数据
     * @return 全部用户的列表
     */
    PageResult<Admin> findByPage(int pageNo, int pageSize);

    /**
     * 根据字符串查询用户，分页查询
     * @param name 字符串
     * @param pageNo 开始的索引
     * @param pageSize 一次显示多少数据
     * @return 符合条件的用户的列表
     */
    PageResult<Admin> searchAdminsByName(String name, int pageNo, int pageSize);


    /**
     * 刪除用戶
     * @param id 用戶ID
     * @return 是否刪除成功
     */
    boolean deleteAdmin(Integer id);

    // 根据ID查询用户
    Admin getAdminById(Integer id) throws Exception;

    // 新增用户
    boolean addAdmin(Admin admin);

    //判断是否已经存在用户名
    boolean adminExists(String name);

}
