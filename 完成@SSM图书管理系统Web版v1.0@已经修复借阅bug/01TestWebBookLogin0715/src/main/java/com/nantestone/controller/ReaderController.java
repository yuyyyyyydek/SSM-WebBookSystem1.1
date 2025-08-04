package com.nantestone.controller;

import com.nantestone.common.Result;
import com.nantestone.entity.User;
import com.nantestone.service.ReaderService;
import com.nantestone.util.PageResult;
import io.micrometer.common.util.StringUtils;
import lombok.extern.slf4j.Slf4j;
import org.apache.ibatis.annotations.Select;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import com.nantestone.entity.Reader;


@Slf4j
@CrossOrigin(origins = "*")
@Controller
@RequestMapping("/reader")
public class ReaderController {

    @Autowired
    private ReaderService readerService;

    // 分页查询所有读者
    @GetMapping(value="/list", produces = MediaType.APPLICATION_JSON_VALUE)
    @ResponseBody
    public PageResult<Reader> listReader(
            @RequestParam(value="page", defaultValue="1") int page,
            @RequestParam(value="size", defaultValue="10") int size,
            @RequestParam(value="keyword", required = false) String keyword){

        if(keyword == null || keyword.trim().isEmpty()){
            return readerService.findByPage(page, size);
        } else {
            PageResult<Reader> readerPageResult = readerService.searchReadersByName(keyword, page, size);
            System.out.println(readerPageResult);
            return readerPageResult;
        }
    }
    // 删除接口

    @DeleteMapping("/{id}")
    @ResponseBody
    public Result deleteReader(@PathVariable("id") Integer id){
        try{
            if(id == null || id <= 0){
                return Result.error("无效的读者ID");
            }
            boolean success = readerService.deleteReader(id);
            return success ? Result.success("删除成功") : Result.error("删除失败");
        } catch (Exception e){
            return Result.error("删除失败:" + e.getMessage());
        }
    }


    // 根据ID查询读者

    @GetMapping("/{id}")
    @ResponseBody
    public ResponseEntity<Reader> getReaderById(@PathVariable("id") Integer id){
        try{
            Reader reader = readerService.getReaderById(id);
            if(reader != null){
                return ResponseEntity.ok(reader);
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e){
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // 以下是读者增添
    @PostMapping
    @ResponseBody
    public Result addReader(@RequestBody Reader reader){
        try{
            // 数据验证
            if(StringUtils.isBlank(reader.getReader())){
                return Result.error(400, "读者名称不能为空");
            }
            if(reader.getReader().contains(" ")){
                return Result.error(400, "读者名不能包含空格");
            }
            if(reader.getReader().length() > 12){
                return Result.error(400, "读者名长度不能超过12位");
            }
            if(StringUtils.isBlank(reader.getReaderPassword())){
                return Result.error(400, "读者密码不能为空");
            }
            if(reader.getReaderPassword().startsWith(" ") ||
                    reader.getReaderPassword().endsWith(" ")||
                    reader.getReaderPassword().contains(" ")){
                return Result.error(400, "密码不能有空格");
            }

            // 检查用户名是否已经存在
            if(readerService.readerExists(reader.getReader())){
                return Result.error(400, "该读者已经存在");
            }
            boolean success = readerService.addReader(reader);
            return success ? Result.success("添加成功") : Result.error("添加失败");
        } catch (Exception e){
            log.error("添加读者失败", e);
            return Result.error(500, "添加失败: " + e.getMessage());
        }
    }

}
