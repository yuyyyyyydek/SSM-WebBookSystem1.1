package com.nantestone.service.Impl;

import com.nantestone.common.Result;
import com.nantestone.entity.Admin;
import com.nantestone.mapper.AdminMapper;
import com.nantestone.service.AdminService;
import com.nantestone.util.PageResult;
import jakarta.servlet.http.HttpSession;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Slf4j
@Service
public class AdminServiceImpl implements AdminService {

    @Autowired
    private AdminMapper adminMapper;

    @Autowired
    private HttpSession session;


    /**
     * 查询所有的用户信息
     * @param pageNo 开始的索引
     * @param pageSize 一次显示多少数据
     * @return 返回所有用户信息列表
     */
    @Override
    public PageResult<Admin> findByPage(int pageNo, int pageSize) {
        int start = (pageNo - 1) * pageSize;
        List<Admin> admins = adminMapper.findByPage(start, pageSize);
        int total = adminMapper.count();
        return new PageResult<>(total, admins);
    }

    /**
     * 查询指定字符串的用户
     * @param name 字符串
     * @param pageNo 开始的索引
     * @param pageSize 一次显示多少数据
     * @return 返回含有指定字符串的用户名称
     */
    @Override
    public PageResult<Admin> searchAdminsByName(String name, int pageNo, int pageSize) {
        int start = (pageNo - 1) * pageSize;
        List<Admin> admins = adminMapper.searchAdminsByName(name, start, pageSize);
        int total = adminMapper.countByName(name); //这里报错才对
        return new PageResult<>(total, admins);
    }

    @Override
    @Transactional(rollbackFor = {Exception.class})
    public boolean deleteAdmin(Integer id) {

//        try{
            // 1. 获取当前登录用户名
            String currentUsername = (String) session.getAttribute("username");


            // 1. 先检查用户是否存在
            Admin admin = adminMapper.selectById(id);
            if(admin == null){
                return false;
            }

            // 3.检查是否尝试删除当前登录账号
            if(currentUsername != null && currentUsername.equals(admin.getAdmini())){
                log.warn("尝试删除当前登录账号: {}", currentUsername);
                throw new RuntimeException("您不能删除当前已经登录的用户");
            }


            // 2. 执行删除操作
            int result = adminMapper.deleteById(id);

            // 3. 返回操作结果(影响行数大于0表示成功)
            return result > 0;

    }

    /**
     * 根据ID准确查询用户名
     * @param id 用户的ID
     * @return 返回查询到的用户
     */
    @Override
    public Admin getAdminById(Integer id) throws Exception{
        try{
            Admin admin = adminMapper.selectById(id);
            if(admin == null){
                log.warn("用户不存在, ID：{}", id);
            }
            return admin;
        } catch (Exception e) {
            log.error("查询用户失败, ID: {}", id, e);
            throw new Exception("数据库查询失败", e);
        }
    }

    /**
     * 新增用户
     * @param admin 用户对象
     * @return 返回是否创建成功
     */
    @Override
    public boolean addAdmin(Admin admin) {
        try{
            // 执行插入
            int result = adminMapper.insert(admin);
            return result > 0;
        } catch (Exception e) {
            log.error("添加用户失败", e);
            throw new RuntimeException("添加用户失败", e);
        }
    }

    /**
     * 查询是否已经存在该用户名
     * @param name 用户的用户名
     * @return 返回是否存在的用户名
     */
    @Override
    public boolean adminExists(String name) {
        // 查询是否存在该用户名
        return adminMapper.countByName(name) > 0;
    }
}
