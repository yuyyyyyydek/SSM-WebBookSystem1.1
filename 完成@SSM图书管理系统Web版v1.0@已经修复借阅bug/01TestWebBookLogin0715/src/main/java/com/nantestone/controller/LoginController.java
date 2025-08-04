package com.nantestone.controller;

import com.nantestone.entity.BaseUser;
import com.nantestone.service.SelectUserService;
import com.nantestone.util.UserConstants;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.Map;

@Controller
public class LoginController {

    @Autowired
    private SelectUserService selectUserService;




    @PostMapping("/login")
    public String login(
            @RequestParam("username") String username,
            @RequestParam("password") String password,
            @RequestParam("userType") String userType,
            HttpSession session,
            Model model) {
        System.out.println("您的身份是" + userType);
        System.out.println(username);
        System.out.println(password);
        BaseUser currentUserOrAdmin = selectUserService.selectUser(username, password, userType);



        if(currentUserOrAdmin != null){

            session.setAttribute("currentUser", currentUserOrAdmin);
            if("admin".equals(currentUserOrAdmin.getRole())){
                System.out.println("管理员用户登录成功");
                // 将用户名设置到UserConstants中
//                UserConstants.setCurrentUsername(username);
                session.setAttribute("username", username);
//                return "forward:/Home.html";
//                return "/admin/Home";
                return "redirect:/home";
            } else if("reader".equals(currentUserOrAdmin.getRole())){
                System.out.println("读者登录成功");
                return "redirect:/reader";
            } else {
                model.addAttribute("error","用户名或密码错误");
            }
        }
        return "index"; // 返回登录页面

    }

    @GetMapping("/currentUser")
    @ResponseBody
    public ResponseEntity<?> getCurrentUser(HttpSession session){
        // 从session中获取用户名
        String username = (String) session.getAttribute("username");
        if(username != null){
            return ResponseEntity.ok(Collections.singletonMap("username", username));
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
    }

    // 处理退出登录请求, POST方法, 路径为/logout
    @PostMapping("/logout")
    @ResponseBody
    public ResponseEntity<?> logout(HttpSession session){
        // 清除UserConstants中的用户名
//        UserConstants.clear();
        // 使session失效
        session.invalidate();
        // 返回200状态码
        return ResponseEntity.ok().build();
    }




    // 显示登录页面(GET)
    @GetMapping("/login")
    public String showLoginForm() {
        return "index"; // 返回登录页面视图
    }


    // 主页(GET)
    @GetMapping("/home")
    public String showHomePage(HttpSession session) {


        if (session.getAttribute("currentUser") == null) {
            return "redirect:/login"; // 未登录则重定向
        }
        return "/admin/Home"; // 返回主页视图
    }

    // 主页(GET)
    @GetMapping("/reader")
    public String showHomePage2(HttpSession session) {
        if (session.getAttribute("currentUser") == null) {
            return "redirect:/login"; // 未登录则重定向
        }
        return "/user/ReaderHome"; // 返回主页视图
    }
}
