package com.nantestone.controller;

import com.nantestone.common.Result;
import com.nantestone.entity.Book;
import com.nantestone.service.BookService;
import com.nantestone.util.PageResult;
import io.micrometer.common.util.StringUtils;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;

@Slf4j
@CrossOrigin(origins = "*")
@Controller
@RequestMapping("/book")
public class BookController {
    @Autowired
    private BookService bookService;


    // 分页查询所有图书, 用户端
    @RequestMapping(value = "/list", produces = MediaType.APPLICATION_JSON_VALUE)
    @ResponseBody
    public PageResult<Book> listBooks(
            @RequestParam(value = "page", defaultValue = "1") int page,
            @RequestParam(value = "size", defaultValue = "10") int size,
            @RequestParam(value = "keyword", required = false) String keyword) {

        if (keyword == null || keyword.trim().isEmpty()) {
            return bookService.findByPage(page, size);
        } else {
            return bookService.searchBooksByName(keyword, page, size);
        }
    }


    // 读者端图书查询接口
    @GetMapping(value = "/reader/list", produces = MediaType.APPLICATION_JSON_VALUE)
    @ResponseBody
    public PageResult<Book> listBooksForReader(
            @RequestParam(value = "page", defaultValue = "1") int page,
            @RequestParam(value = "size", defaultValue = "10") int size,
            @RequestParam(value = "keyword", required = false) String keyword) {

        if (keyword == null || keyword.trim().isEmpty()) {
            return bookService.findByPage(page, size);
        } else {
            return bookService.searchBooksByName(keyword, page, size);
        }
    }

    // 删除接口
    @DeleteMapping("/{id}")
    @ResponseBody
    public Result deleteBook(@PathVariable("id") Integer id) {
        try {
            if (id == null || id <= 0) {
                return Result.error("无效的图书ID");
            }

            boolean success = bookService.deleteBook(id);
            return success ? Result.success("删除成功") : Result.error("删除失败");
        } catch (Exception e) {
            return Result.error("删除失败: " + e.getMessage());
        }
    }



    // 根据ID查询图书
    @GetMapping("/{id}")
    @ResponseBody
    public ResponseEntity<Book> getBookById(@PathVariable("id") Integer id){
        try{
            Book book = bookService.getBookById(id);
            if(book != null){
                return ResponseEntity.ok(book);
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }




    @PutMapping("/{id}")
    @ResponseBody
    public Result updateBook(@PathVariable("id") Integer id, @RequestBody Book book) {
        System.out.println(id);
        System.out.println(book);
        try {
            // 验证ID匹配
            if (!id.equals(book.getId())) {
                return Result.error(400, "ID不匹配");
            }

            // 数据验证
            if (StringUtils.isBlank(book.getBookName())) {
                return Result.error(400, "图书名称不能为空");
            }

            // 记录日志
            log.info("正在更新图书: ID={}, 数据={}", id, book);

            boolean success = bookService.updateBook(book);
            return success ? Result.success("修改成功") : Result.error("修改失败");

        } catch (Exception e) {
            log.error("更新图书出错", e);
            return Result.error(500, "服务器内部错误: " + e.getMessage());
        }
    }

    // 以下是图书增添相关
    @PostMapping
    @ResponseBody
    public Result addBook(@RequestBody Book book) {
        try{
            // 数据验证
            if(StringUtils.isBlank(book.getBookName())) {
                return Result.error(400, "图书名称不能为空");
            }
            if(StringUtils.isBlank(book.getBookAuthor())){
                return Result.error(400, "图书作者不能为空");
            }
            if(book.getBookPrice() == null || book.getBookPrice().compareTo(BigDecimal.ZERO) <= 0){
                return Result.error(400, "图书价格必须大于0");
            }
            if(book.getBookAmount() == null || book.getBookAmount() <= 0){
                return Result.error(400, "图书数量必须大于0");
            }


            // 检查图书是否已存在
            if(bookService.bookExists(book.getBookName(),book.getBookAuthor())){
                return Result.error(400, "该图书已存在");
            }

            boolean success = bookService.addBook(book);
            return success ? Result.success("添加成功") : Result.error("添加失败");
        } catch (Exception e) {
            log.error("添加图书失败", e);
            return Result.error(500, "添加失败: " + e.getMessage());
        }
    }


}
