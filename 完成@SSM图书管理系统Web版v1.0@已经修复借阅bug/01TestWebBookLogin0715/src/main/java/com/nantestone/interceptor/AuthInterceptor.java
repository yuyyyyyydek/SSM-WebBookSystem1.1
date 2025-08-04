package com.nantestone.interceptor;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.springframework.web.servlet.HandlerInterceptor;

public class AuthInterceptor implements HandlerInterceptor {

    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception{
        HttpSession session = request.getSession();
        String uri = request.getRequestURI();

        // 检查用户登录
        if(uri.startsWith("/user/") && session.getAttribute("currentUser") == null){
            response.sendRedirect("/login");
            return false;
        }

        // 检查管理员登录
        if(uri.startsWith("/admin/") && session.getAttribute("currentAdmin") == null){
            response.sendRedirect("/login");
            return false;
        }

        return true;

    }
}
