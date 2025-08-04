package com.nantestone.service;

import com.nantestone.entity.Reader;
import com.nantestone.mapper.AdminMapper;
import com.nantestone.mapper.ReaderMapper;
import com.nantestone.mapper.UserMapper;
import com.nantestone.entity.Admin;
import com.nantestone.entity.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserMapper userMapper;

    @Autowired
    private ReaderMapper readerMapper;

    @Autowired
    private AdminMapper adminMapper;

    public Reader validateReader(String username, String password){
        Reader reader = readerMapper.findByReaderName(username);
        if(reader != null && password.equals(reader.getReaderPassword())){
            return reader;
        }

        return null;
    }


    public Admin validateAdmin(String adminName, String password){
        Admin admin = adminMapper.findByAdminName(adminName);
        if(admin != null && password.equals(admin.getAdmpass())){
            return admin;
        }
        return null;
    }



}
