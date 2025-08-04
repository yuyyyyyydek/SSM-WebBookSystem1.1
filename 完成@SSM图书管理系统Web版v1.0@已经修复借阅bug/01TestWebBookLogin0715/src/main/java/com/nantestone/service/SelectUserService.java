package com.nantestone.service;

import com.nantestone.entity.Admin;
import com.nantestone.entity.BaseUser;
import com.nantestone.entity.Reader;
import com.nantestone.entity.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class SelectUserService {

    @Autowired
    private UserService userService;

    // 判断用户类型是什么，以便进入各自的系统
    public BaseUser selectUser(String username, String password, String userType){

       if (userType.equals("admin")){
            // 验证管理员
            Admin admin = userService.validateAdmin(username, password);
            if(admin != null){
                return admin;
            }
        } else if(userType.equals("reader")){
            // 验证读者
            Reader reader = userService.validateReader(username, password);
            if(reader != null){
                return reader;
            }

        } else {
            return null;
        }

        return null;
    }

}



