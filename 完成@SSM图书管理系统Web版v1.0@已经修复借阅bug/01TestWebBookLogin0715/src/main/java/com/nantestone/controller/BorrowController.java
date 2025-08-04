package com.nantestone.controller;


import com.nantestone.common.Result;
import com.nantestone.entity.BorrowRecord;
import com.nantestone.service.BorrowService;
import com.nantestone.util.PageResult;
import io.micrometer.common.util.StringUtils;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Map;

@Slf4j
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/borrow")
public class BorrowController {

    @Autowired
    private BorrowService borrowService;

    @GetMapping("/list")
    public ResponseEntity<?> listBorrowRecords(
            @RequestParam(value = "page", defaultValue = "1") int page,
            @RequestParam(value = "size", defaultValue = "10") int size,
            @RequestParam(value = "keyword", required = false) String keyword) {

        try {
            PageResult<BorrowRecord> result;
            if (StringUtils.isBlank(keyword)) {
                result = borrowService.findByPage(page, size);
            } else {
                result = borrowService.searchBorrowRecords(keyword, page, size);
            }
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            log.error("获取借阅列表失败", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of(
                            "message", "获取借阅列表失败",
                            "error", e.getMessage()
                    ));
        }
    }



    //    // 归还图书1
// 在借阅流水列表中归还图书
    @PostMapping("/return")
    public Result returnBook(@RequestBody Map<String, Object> params){
        try {
            // 处理可能的字符串类型数字
            Integer id = null;
            Integer bookId = null;



            try {
                id = params.get("id") instanceof Integer ?
                        (Integer) params.get("id") :
                        Integer.parseInt(params.get("id").toString());

                bookId = params.get("bookId") instanceof Integer ?
                        (Integer) params.get("bookId") :
                        Integer.parseInt(params.get("bookId").toString());



            } catch (Exception e) {
                return Result.error("参数格式错误，需要数字类型的id和bookId");
            }

//        if(id == null || id <= 0){
//            return Result.error("无效的借阅记录ID");
//        }
//
//        if (bookId == null || bookId <= 0) {
//            return Result.error("无效的图书ID");
//        }

            return borrowService.returnBook(id, bookId);
        } catch (Exception e) {
            log.error("归还图书异常", e);
            return Result.error("服务器内部错误: " + e.getMessage());
        }
    }




    // 添加借阅记录
    @PostMapping("/add")
    public Result addBorrowRecord(@RequestBody BorrowRecord record) {
        // 数据验证
        if (record.getBookId() == null || record.getBookId() <= 0) {
            return Result.error("无效的图书ID");
        }
        if (StringUtils.isBlank(record.getLender())) {
            return Result.error("借阅者姓名不能为空");
        }
        if (StringUtils.isBlank(record.getMobile())) {
            return Result.error("手机号不能为空");
        }
        // 验证押金必须大于图书价格
        if (record.getMoney() == null || record.getMoney().compareTo(record.getBookPrice()) < 0) {
            return Result.error("押金必须大于图书价格");
        }
        if(StringUtils.isBlank(record.getTime())){
            return Result.error("借阅时间不能为空");
        }
//        if (record.getBookAmount() == null || record.getBookAmount() <= 0) {
//            return Result.error("借阅数量必须大于0");
//        }
//        if (StringUtils.isBlank(record.getBookType())) {
//            return Result.error("图书类型不能为空");
//        }

        // 设置借阅时间
//        record.setTime(LocalDateTime.now());
//        record.setTime(LocalDateTime.now().toString());
        return borrowService.addBorrowRecord(record);
    }

    // 获取单个借阅记录
    @GetMapping("/{id}")
    public Result getBorrowRecord(@PathVariable("id") Integer id) {
        if (id == null || id <= 0) {
            return Result.error("无效的ID");
        }

        BorrowRecord record = borrowService.getBorrowRecordById(id);
        if (record == null) {
            return Result.error("借阅记录不存在");
        }
        return Result.success(record);
    }

}