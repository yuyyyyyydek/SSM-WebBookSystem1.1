package com.nantestone.service;

import com.nantestone.common.Result;
import com.nantestone.entity.BorrowRecord;
import com.nantestone.util.PageResult;

public interface BorrowService {

    // 分页查询借阅记录
    PageResult<BorrowRecord> findByPage(int page, int size);

    // 搜索借阅记录
    PageResult<BorrowRecord> searchBorrowRecords(String keyword, int page, int size);

    // 归还图书
    Result returnBook(Integer id, Integer bookId);

    // 添加借阅记录
    Result addBorrowRecord(BorrowRecord record);

    // 根据ID获取借阅记录
    BorrowRecord getBorrowRecordById(Integer id);


}
