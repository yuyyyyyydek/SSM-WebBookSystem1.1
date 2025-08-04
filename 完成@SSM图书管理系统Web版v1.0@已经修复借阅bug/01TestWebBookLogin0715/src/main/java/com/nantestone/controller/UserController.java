package com.nantestone.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping()
public class UserController {

    // 跳转到读者注册页面
    @RequestMapping("/toReaderRegister")
    public String showReaderRegisterPage(){
        return "user/ReaderAdd4";
    }

    // 跳转到登录页面
    @RequestMapping("/toIndex")
    public String showIndexPage(){
        return "index";
    }


}
