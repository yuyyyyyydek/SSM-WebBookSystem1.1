package com.nantestone.controller;

import com.nantestone.common.Result;
import com.nantestone.entity.Admin;
import com.nantestone.service.AdminService;
import com.nantestone.util.PageResult;
import io.micrometer.common.util.StringUtils;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

@Slf4j
@CrossOrigin(origins = "*")
@Controller
@RequestMapping("/user")
public class AdminController {

    @Autowired
    private AdminService adminService;

    // 分页查询所有用户
    @GetMapping(value = "/list", produces = MediaType.APPLICATION_JSON_VALUE)
    @ResponseBody
    public PageResult<Admin> listAdmins(
            @RequestParam(value = "page", defaultValue = "1") int page,
            @RequestParam(value = "size", defaultValue = "10") int size,
            @RequestParam(value = "keyword", required = false) String keyword){

        if(keyword == null || keyword.trim().isEmpty()){
            return adminService.findByPage(page, size);
        } else {
            PageResult<Admin> adminPageResult = adminService.searchAdminsByName(keyword, page, size);
            System.out.println(adminPageResult);
            return adminPageResult;
        }

    }

    // 删除接口
    @DeleteMapping("/{id}")
    @ResponseBody
    public Result deleteAdmin(@PathVariable("id") Integer id){
        try{
            if(id == null || id <= 0){
                return Result.error("无效的用户ID");
            }



            boolean success = adminService.deleteAdmin(id);
            return success ? Result.success("删除成功") : Result.error("删除失败");
        } catch (RuntimeException e){
            // 捕获不可删除当前登录账号的异常
//            return Result.error(e.getMessage());
                return Result.error(40001, "无法删除,您不能删除当前已经登录的用户");
        } catch (Exception e) {
            return Result.error("删除失败:" + e.getMessage());
        }

    }

    // 根据ID查询用户
    @GetMapping("/{id}")
    @ResponseBody
    public ResponseEntity<Admin> getAdminById(@PathVariable("id") Integer id){
        try{
           Admin admin = adminService.getAdminById(id);
           if(admin != null){
               return ResponseEntity.ok(admin);
           } else {
               return ResponseEntity.notFound().build();
           }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }


    // 以下是用户增添
    @PostMapping
    @ResponseBody
    public Result addAdmin(@RequestBody Admin admin){
        try{
            // 数据验证
            if(StringUtils.isBlank(admin.getAdmini())){
                return Result.error(400, "用户名称不能为空");
            }
            if(admin.getAdmini().length() > 12){
                return Result.error(400, "用户名长度不能超过12位");
            }
            if(admin.getAdmini().contains(" ")){
                return Result.error(400, "用户名不能包含空格");
            }
            if(StringUtils.isBlank(admin.getAdmpass())){
                return Result.error(400,"用户密码不能为空");
            }
            if(admin.getAdmpass().startsWith(" ") ||
                    admin.getAdmpass().endsWith(" ")||
                    admin.getAdmpass().contains(" ")){
                return Result.error(400, "密码不能有空格");
            }

            // 检查用户名是否已经存在
            if(adminService.adminExists(admin.getAdmini())){
                return Result.error(400,"该用户已经存在");
            }
            boolean success = adminService.addAdmin(admin);
            return success ? Result.success("添加成功") : Result.error("添加失败");
        } catch (Exception e) {
            log.error("添加用户失败", e);
            return Result.error(500, "添加失败: " + e.getMessage());
        }
    }


}
